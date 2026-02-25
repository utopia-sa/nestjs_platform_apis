import { Injectable, Inject } from '@nestjs/common';
import { SmsProvidersEnum } from './providers/sms-providors.enum';
import { SmsProviderOptionDto } from './dto/sms-options-dto';
import type { ISmsProvider } from './providers/sms-providers.interface';

export const SMS_PROVIDERS_MAP = 'SMS_PROVIDERS_MAP';

@Injectable()
export class SmsService {
  constructor(
    @Inject(SMS_PROVIDERS_MAP)
    private readonly providers: Map<SmsProvidersEnum, ISmsProvider>,
  ) {}
  async send(options: SmsProviderOptionDto, provider: SmsProvidersEnum) {
    const providerClass = this.providers.get(provider);

    if (!providerClass) {
      throw new Error(`SMS Provider ${provider} not found/registered.`);
    }

    await providerClass.sendSms(options);
  }
}
