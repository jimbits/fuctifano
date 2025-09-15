import emailjs from '@emailjs/browser';
import { EmailFormData, EmailJSResponse } from '@/types/email.types';

class EmailService {
    private serviceId: string;
    private templateId: string;
    private publicKey: string;

    constructor() {
        this.serviceId = process.env.VITE_EMAILJS_SERVICE_ID || '';
        this.templateId = process.env.VITE_EMAILJS_TEMPLATE_ID || '';
        this.publicKey = process.env.VITE_EMAILJS_PUBLIC_KEY || '';

        // Initialize EmailJS
        emailjs.init(this.publicKey);
    }

    async sendEmail(formData: EmailFormData): Promise<EmailJSResponse> {
        try {
            const response = await emailjs.send(
                this.serviceId,
                this.templateId,
                formData
            );
            return response;
        } catch (error) {
            throw new Error(`Failed to send email: ${error}`);
        }
    }
}

export const emailService = new EmailService();