import { Module } from '@nestjs/common';
import { PartnerApplicationController } from './partner-application.controller';
import { PartnerApplicationService } from './partner-application.service';
import { PartnerApplicationEntity } from './partner-application.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([PartnerApplicationEntity])],
  controllers: [PartnerApplicationController],
  providers: [PartnerApplicationService],
})
export class PartnerApplicationModule {}
