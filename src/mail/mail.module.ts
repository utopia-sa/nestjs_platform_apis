import { Module } from '@nestjs/common';
import { MailService } from './mail.service';
import { GmailProvider } from './providers/gmail/gmail.provider';
import { ConfigService } from '../config/config.service';
import { MailController } from './mail.controller';
import { MailgunProvider } from './providers/mail-gun/mail-gun.provider';

@Module({
  controllers: [MailController],
  providers: [MailService, ConfigService, GmailProvider, MailgunProvider],
  exports: [MailService],
})
export class MailModule {}
