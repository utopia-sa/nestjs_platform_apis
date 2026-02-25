import { Module } from '@nestjs/common';
import { ConfigModule } from '../config/config.module';
import { TemplateModule } from '../template/template.module';

import { GmailProvider } from './providers/gmail/gmail.provider';
import { MailgunProvider } from './providers/mail-gun/mail-gun.provider';
import { MailProviderTypeEnum } from './providers/mail-providors.enum';
import type { IMailProvider } from './providers/mail-providers.interface';

import { MailService, MAIL_PROVIDERS_MAP } from './mail.service';

@Module({
  imports: [TemplateModule, ConfigModule],
  providers: [
    GmailProvider,
    MailgunProvider,
    {
      provide: MAIL_PROVIDERS_MAP,
      useFactory: (
        gmail: GmailProvider,
        mailgun: MailgunProvider,
      ): Map<MailProviderTypeEnum, IMailProvider> => {
        const map = new Map<MailProviderTypeEnum, IMailProvider>();
        map.set(MailProviderTypeEnum.GMAIL, gmail);
        map.set(MailProviderTypeEnum.MAILGUN, mailgun);
        return map;
      },
      inject: [GmailProvider, MailgunProvider],
    },
    MailService,
  ],
  exports: [MailService],
})
export class MailModule {}
