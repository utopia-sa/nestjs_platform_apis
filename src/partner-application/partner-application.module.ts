import { Module } from '@nestjs/common';
import { PartnerApplicationController } from './partner-application.controller';
import { PartnerApplicationService } from './partner-application.service';
import { PartnerApplicationEntity } from './partner-application.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PartnerApplicationReplyEntity } from './partner-application-reply.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PartnerApplicationEntity,
      PartnerApplicationReplyEntity,
    ]),
  ],
  controllers: [PartnerApplicationController],
  providers: [PartnerApplicationService],
})
export class PartnerApplicationModule {}
