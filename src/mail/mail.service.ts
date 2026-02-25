import { Injectable, Inject } from '@nestjs/common';
import { MailProviderOptionDto } from './providers/mail-provider-option.dto';
import { MailProviderTypeEnum } from './providers/mail-providors.enum';
import type { IMailProvider } from './providers/mail-providers.interface';
import { TemplateService } from '../template/template.service';
import { platformLanguageEnum } from 'src/utils/lang.enum';

export const MAIL_PROVIDERS_MAP = 'MAIL_PROVIDERS_MAP';

@Injectable()
export class MailService {
  constructor(
    @Inject(MAIL_PROVIDERS_MAP)
    private readonly providers: Map<MailProviderTypeEnum, IMailProvider>,
    private readonly templateService: TemplateService,
  ) {}

  //   async sendMail(options: MailProviderOptionDto): Promise<boolean> {
  //     return this.gmailProvider.sendMail(options);
  //   }
  sendMail(
    options: MailProviderOptionDto,
    providerType: MailProviderTypeEnum,
  ): Promise<boolean> {
    let providerClass = this.providers.get(providerType);

    // Default fallback to Gmail if requested provider doesn't exist
    if (!providerClass) {
      providerClass = this.providers.get(MailProviderTypeEnum.GMAIL);
    }

    if (!providerClass) {
      throw new Error(`Mail Provider ${providerType} not found/registered.`);
    }

    return providerClass.sendMail(options);
  }

  async sendOtpMail(
    to: string,
    otp: string,
    expiry: number,
    providerType: MailProviderTypeEnum,
    lang: platformLanguageEnum,
  ) {
    const html = await this.templateService.render(__dirname, 'otp-email.hbs', {
      lang: lang,
      isRTL: lang === platformLanguageEnum.AR ? true : false,
      code: otp,
      expiresInMinutes: expiry,
      supportEmail: 'support@utopia.com',
      supportPhone: '+966123456789',
      year: new Date().getFullYear(),
    });
    const options = {
      to,
      subject: 'Your OTP Code from Utopia Company',
      html,
      // text,
    };

    return this.sendMail(options, providerType);
  }
}
