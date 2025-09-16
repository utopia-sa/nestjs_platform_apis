import { Module } from '@nestjs/common';
import { ZohoService } from './zoho.service';
import { ZohoController } from './zoho.controller';
import { ZohoTokenService } from './zoho-token.service';
import { ConfigModule } from '../config/config.module';

@Module({
  imports: [ConfigModule],
  controllers: [ZohoController],
  providers: [ZohoService, ZohoTokenService],
  exports: [ZohoService],
})
export class ZohoModule {}
