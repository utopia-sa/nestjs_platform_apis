import { Injectable } from '@nestjs/common';
import { ISmsProvider } from '../sms-providers.interface';
import { SmsProviderOptionDto } from 'src/sms/dto/sms-options-dto';

@Injectable()
export class MsegatProvider implements ISmsProvider {
  sendSms(options: SmsProviderOptionDto) {
    console.log(`Msegat Provider`);
  }
}
