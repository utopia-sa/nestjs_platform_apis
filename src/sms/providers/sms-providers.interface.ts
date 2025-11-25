import { SmsProviderOptionDto } from '../dto/sms-options-dto';

export interface ISmsProvider {
  sendSms(options: SmsProviderOptionDto);
}
