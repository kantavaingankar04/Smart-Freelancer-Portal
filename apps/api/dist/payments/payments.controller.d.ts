import { PaymentsService } from './payments.service';
export declare class PaymentsController {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    createIntent(body: {
        invoiceId: string;
        amount: number;
        currency?: string;
    }): Promise<{
        clientSecret: string | null;
        id: string;
    }>;
}
