import { Injectable } from '@nestjs/common';
import { MailProviderOptionDto } from './providers/mail-provider-option.dto';
import { GmailProvider } from './providers/gmail/gmail.provider';

@Injectable()
export class MailService {
  constructor(private readonly gmailProvider: GmailProvider) {}

  async sendMail(options: MailProviderOptionDto): Promise<boolean> {
    return this.gmailProvider.sendMail(options);
  }
}
