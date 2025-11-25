import { Injectable } from '@nestjs/common';
import { SmsProvidersEnum } from './providers/sms-providors.enum';
import { SmsProviderOptionDto } from './dto/sms-options-dto';
import { MsegatProvider } from './providers/msegat/msegat.provider';

@Injectable()
export class SmsService {
  constructor(private msegatProvider: MsegatProvider) {}
  sendSms(options: SmsProviderOptionDto, provider: SmsProvidersEnum) {
    const providerClass = this.chooseProvider(provider);

    providerClass.sendSms(options);
  }

  private chooseProvider(provider: SmsProvidersEnum) {
    switch (provider) {
      case SmsProvidersEnum.MSEGAT:
        return this.msegatProvider;

      //   case MailProviderTypeEnum.MAILGUN:
      //     return this.mailgunProvider;

      default:
        return this.msegatProvider;
    }
  }
}
