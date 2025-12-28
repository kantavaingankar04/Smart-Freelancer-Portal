import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma.service';
export declare class PaymentsService {
    private configService;
    private prisma;
    private stripe;
    constructor(configService: ConfigService, prisma: PrismaService);
    createPaymentIntent(invoiceId: string, amount: number, currency?: string): Promise<{
        clientSecret: string | null;
        id: string;
    }>;
}
