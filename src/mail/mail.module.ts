import { Module } from '@nestjs/common';
import { MailService } from './mail.service';
import { GmailProvider } from './providers/gmail/gmail.provider';
import { ConfigService } from '../config/config.service';
import { MailController } from './mail.controller';

@Module({
  controllers: [MailController],
  providers: [MailService, GmailProvider, ConfigService],
})
export class MailModule {}
