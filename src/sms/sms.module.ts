import { Module } from '@nestjs/common';
import { ConfigModule } from '../config/config.module';

import { SmsController } from './sms.controller';

import { SmsService } from './sms.service';
import { MsegatProvider } from './providers/msegat/msegat.provider';

@Module({
  imports: [ConfigModule],
  controllers: [SmsController],
  providers: [SmsService, MsegatProvider],
  exports: [SmsService],
})
export class SmsModule {}
