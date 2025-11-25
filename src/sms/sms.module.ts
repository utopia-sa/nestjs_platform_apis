import { Module } from '@nestjs/common';
import { SmsController } from './sms.controller';
import { SmsService } from './sms.service';
import { MsegatProvider } from './providers/msegat/msegat.provider';

@Module({
  controllers: [SmsController],
  providers: [SmsService, MsegatProvider],
})
export class SmsModule {}
