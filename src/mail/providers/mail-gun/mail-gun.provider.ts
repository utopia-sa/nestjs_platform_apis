import { MailProvider } from '../providers.interface';

export class MailgunProvider implements MailProvider {
  async sendMail(options: {
    to: string;
    subject: string;
    text?: string;
    html?: string;
    from?: string;
  }): Promise<boolean> {
    // Use mailgun-js for actual implementation.
    // This is a stub.
    console.log('Sending via Mailgun:', options);
    return true;
  }
}
