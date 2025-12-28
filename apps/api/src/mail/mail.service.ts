import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
    private transporter: nodemailer.Transporter;
    private readonly logger = new Logger(MailService.name);

    constructor() {
        this.transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.example.com',
            port: parseInt(process.env.SMTP_PORT || '587'),
            secure: false, // true for 465, false for other ports
            auth: {
                user: process.env.SMTP_USER || 'user',
                pass: process.env.SMTP_PASS || 'pass',
            },
        });
    }

    async sendTaskAssignmentEmail(to: string, taskTitle: string, projectName: string) {
        const mailOptions = {
            from: process.env.SMTP_FROM || '"Smart Freelancer Portal" <noreply@example.com>',
            to,
            subject: `New Task Assigned: ${taskTitle}`,
            html: `
        <h3>You have been assigned a new task</h3>
        <p><strong>Task:</strong> ${taskTitle}</p>
        <p><strong>Project:</strong> ${projectName}</p>
        <p>Please log in to the portal to view details.</p>
      `,
        };

        try {
            if (process.env.NODE_ENV === 'development' && !process.env.SMTP_HOST) {
                this.logger.log(`[MOCK EMAIL] To: ${to} | Subject: ${mailOptions.subject}`);
                return;
            }

            const info = await this.transporter.sendMail(mailOptions);
            this.logger.log(`Email sent: ${info.messageId}`);
        } catch (error) {
            this.logger.error(`Error sending email: ${error.message}`);
        }
    }
}
