import { Injectable } from '@nestjs/common';
import axios from 'axios';

import { ISmsProvider } from '../sms-providers.interface';
import { SmsProviderOptionDto } from '../../dto/sms-options-dto';
import { MsegatRoutesEnum } from './msegat-routes.enum';
import { ConfigService } from '../../../config/config.service';
import { MsegatSendSmsDto } from './dto/msegat-send.dto';

@Injectable()
export class MsegatProvider implements ISmsProvider {
  constructor(private readonly configService: ConfigService) {}
  async sendSms(options: SmsProviderOptionDto) {
    const msegatParams = this.manipulateParamsToMsegatSendSms(options);
    await this.providerSendSms(msegatParams);
    // console.log(`Msegat Provider`);
  }

  private initMsegatAuthParam(): MsegatSendSmsDto {
    const msegatSendSms = new MsegatSendSmsDto();
    msegatSendSms.userName = this.configService.sms.msegatUserName;
    msegatSendSms.apiKey = this.configService.sms.msegatApiKey;
    msegatSendSms.userSender = this.configService.sms.msegatUserSender;
    return msegatSendSms;
  }

  private manipulateParamsToMsegatSendSms(
    options: SmsProviderOptionDto,
  ): MsegatSendSmsDto {
    const msegatSendSms = this.initMsegatAuthParam();
    msegatSendSms.msg = options.text;
    msegatSendSms.numbers = options.to;
    return msegatSendSms;
  }

  private async providerSendSms(params: MsegatSendSmsDto) {
    try {
      const url =
        this.configService.sms.msegatBaseUrl + MsegatRoutesEnum.SEND_SMS;
      const response = await axios.post(url, null, { params });
      return response.data;
    } catch (error) {
      throw new Error(
        'Msegat SMS Provider Send Error: ' +
          (error.response?.data || error.message || 'Unknown error'),
      );
    }
  }
}
