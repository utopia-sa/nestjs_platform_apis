import { Module } from '@nestjs/common';
import { ZohoService, CRM_PROVIDER } from './zoho.service';
import { ZohoController } from './zoho.controller';
import { ZohoTokenService } from './zoho-token.service';
import { ConfigModule } from '../config/config.module';
import { ZohoCrmProvider } from './providers/zoho-crm.provider';

@Module({
  imports: [ConfigModule],
  controllers: [ZohoController],
  providers: [
    ZohoService,
    ZohoTokenService,
    {
      provide: CRM_PROVIDER,
      useClass: ZohoCrmProvider,
    },
  ],
  exports: [ZohoService],
})
export class ZohoModule {}
