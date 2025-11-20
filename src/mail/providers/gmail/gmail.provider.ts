import { MailProvider } from '../providers.interface';

export class GmailProvider implements MailProvider {
  async sendMail(options: {
    to: string;
    subject: string;
    text?: string;
    html?: string;
    from?: string;
  }): Promise<boolean> {
    // Use nodemailer or Google APIs for actual implementation.
    // This is a stub.
    console.log('Sending via Gmail:', options);
    return true;
  }
}
