export declare class MailService {
    private transporter;
    private readonly logger;
    constructor();
    sendTaskAssignmentEmail(to: string, taskTitle: string, projectName: string): Promise<void>;
}
