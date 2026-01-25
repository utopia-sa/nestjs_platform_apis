import { Injectable } from '@nestjs/common';
import { MailProviderOptionDto } from './providers/mail-provider-option.dto';
import { GmailProvider } from './providers/gmail/gmail.provider';
import { MailProviderTypeEnum } from './providers/mail-providors.enum';
import { MailgunProvider } from './providers/mail-gun/mail-gun.provider';
import { IMailProvider } from './providers/mail-providers.interface';
import { TemplateService } from '../template/template.service';

@Injectable()
export class MailService {
  constructor(
    private readonly gmailProvider: GmailProvider,
    private readonly mailgunProvider: MailgunProvider,
    private readonly templateService: TemplateService,
  ) {}

  //   async sendMail(options: MailProviderOptionDto): Promise<boolean> {
  //     return this.gmailProvider.sendMail(options);
  //   }
  sendMail(
    options: MailProviderOptionDto,
    providerType: MailProviderTypeEnum,
  ): Promise<boolean> {
    const providerClass: IMailProvider = this.chooseProvider(providerType);
    // console.log(providerClass);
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

  async sendOtpMail(
    to: string,
    otp: string,
    expiry: number,
    providerType: MailProviderTypeEnum,
  ) {
    // const html = await this.templateService.render(__dirname, 'otp-email.hbs', {
    //   otp,
    //   expiry,
    // });
    const html = await this.templateService.render(__dirname, 'otp-email.hbs', {
      lang: 'ar',
      isRTL: true,
      clientName: 'John Doe',
      code: otp,
      expiresInMinutes: expiry,
      supportEmail: 'support@utopia.com',
      supportPhone: '+966123456789',
      year: new Date().getFullYear(),
    });
    // const text = await this.templateService.render('/otp-email.txt.hbs', {
    //   otp,
    //   expiry,
    // });

    const options = {
      to,
      subject: 'Your OTP Code from Utopia Company',
      html,
      // text,
    };

    return this.sendMail(options, providerType);
  }
}
