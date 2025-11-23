import { Injectable } from '@nestjs/common';
import { MailProviderOptionDto } from './providers/mail-provider-option.dto';
import { GmailProvider } from './providers/gmail/gmail.provider';
import { MailProviderTypeEnum } from './providors.enum';
import { MailgunProvider } from './providers/mail-gun/mail-gun.provider';
import { IMailProvider } from './providers/providers.interface';

@Injectable()
export class MailService {
  constructor(
    private readonly gmailProvider: GmailProvider,
    private readonly mailgunProvider: MailgunProvider,
  ) {}

  //   async sendMail(options: MailProviderOptionDto): Promise<boolean> {
  //     return this.gmailProvider.sendMail(options);
  //   }
  sendMail(
    options: MailProviderOptionDto,
    providerType: MailProviderTypeEnum,
  ): Promise<boolean> {
    const providerClass: IMailProvider = this.chooseProvider(providerType);
    return providerClass.sendMail(options);
  }

  private chooseProvider(provider: MailProviderTypeEnum) {
    switch (provider) {
      case MailProviderTypeEnum.GMAIL:
        return this.gmailProvider;

      case MailProviderTypeEnum.MAILGUN:
        return this.mailgunProvider;

      default:
        return this.gmailProvider;
    }
  }
}
