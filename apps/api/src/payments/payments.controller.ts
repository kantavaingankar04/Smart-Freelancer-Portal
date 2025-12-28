import { Controller, Post, Body, Param } from '@nestjs/common';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
    constructor(private readonly paymentsService: PaymentsService) { }

    @Post('create-intent')
    async createIntent(@Body() body: { invoiceId: string; amount: number; currency?: string }) {
        return this.paymentsService.createPaymentIntent(body.invoiceId, body.amount, body.currency);
    }
}
