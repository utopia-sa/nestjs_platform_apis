import { Module } from '@nestjs/common';
import { ConfigModule } from '../config/config.module';
import { SmsController } from './sms.controller';
import { SmsService, SMS_PROVIDERS_MAP } from './sms.service';
import { MsegatProvider } from './providers/msegat/msegat.provider';
import { SmsProvidersEnum } from './providers/sms-providors.enum';
import type { ISmsProvider } from './providers/sms-providers.interface';

@Module({
  imports: [ConfigModule],
  controllers: [SmsController],
  providers: [
    MsegatProvider,
    {
      provide: SMS_PROVIDERS_MAP,
      useFactory: (
        msegat: MsegatProvider,
      ): Map<SmsProvidersEnum, ISmsProvider> => {
        const map = new Map<SmsProvidersEnum, ISmsProvider>();
        map.set(SmsProvidersEnum.MSEGAT, msegat);
        return map;
      },
      inject: [MsegatProvider],
    },
    SmsService,
  ],
  exports: [SmsService],
})
export class SmsModule {}
