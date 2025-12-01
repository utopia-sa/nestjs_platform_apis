import { Module } from '@nestjs/common';
import { ConfigModule } from '../config/config.module';
import { TemplateModule } from '../template/template.module';

// import { MailController } from './mail.controller';

import { GmailProvider } from './providers/gmail/gmail.provider';
import { MailgunProvider } from './providers/mail-gun/mail-gun.provider';

import { MailService } from './mail.service';
@Module({
  imports: [TemplateModule, ConfigModule],
  // controllers: [MailController],
  providers: [MailService, GmailProvider, MailgunProvider],
  exports: [MailService],
})
export class MailModule {}
