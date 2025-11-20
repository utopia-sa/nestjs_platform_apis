import { Injectable } from '@nestjs/common';

@Injectable()
export class MailService {
  async sendMail(options: {
    to: string;
    subject: string;
    text?: string;
    html?: string;
    from?: string;
  }): Promise<boolean> {
    // return this.provider.sendMail(options);
    return true;
  }
}
