import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { PrismaService } from '../prisma.service';

@Injectable()
export class PaymentsService {
    private stripe: Stripe;

    constructor(
        private configService: ConfigService,
        private prisma: PrismaService,
    ) {
        const secretKey = this.configService.get('STRIPE_SECRET_KEY') || 'mock_sk_test_123';
        this.stripe = new Stripe(secretKey, {
            apiVersion: '2025-12-15.clover', // Use latest stable
        });
    }

    async createPaymentIntent(invoiceId: string, amount: number, currency: string = 'usd') {
        // 1. Create intent in Stripe
        const paymentIntent = await this.stripe.paymentIntents.create({
            amount: Math.round(amount * 100), // Convert to cents
            currency,
            metadata: { invoiceId },
        });

        // 2. Log pending transaction
        await this.prisma.transaction.create({
            data: {
                invoiceId,
                stripePaymentId: paymentIntent.id,
                amount: amount,
                status: 'PENDING',
            },
        });

        return {
            clientSecret: paymentIntent.client_secret,
            id: paymentIntent.id,
        };
    }

    // Webhook handler would go here to update transaction status
}
