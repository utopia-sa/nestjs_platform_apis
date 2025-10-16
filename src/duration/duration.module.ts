import { Module } from '@nestjs/common';
import { DurationService } from './duration.service';
import { DurationController } from './duration.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DurationEntity } from './durations.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DurationEntity])],
  providers: [DurationService],
  controllers: [DurationController],
})
export class DurationModule {}
