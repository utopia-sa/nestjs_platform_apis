import { Module } from '@nestjs/common';
import { ConsultationController } from './consultation.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConsultationEntity } from './consultation.entity';
import { ConsultationService } from './consultation.service';
import { ConsultationReplyEntity } from './sub-entitites/reply.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([ConsultationEntity, ConsultationReplyEntity]),
  ],
  controllers: [ConsultationController],
  providers: [ConsultationService],
})
export class ConsultationModule {}
