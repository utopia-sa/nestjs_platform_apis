import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';

import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { ServiceEntity } from 'src/service/service.entity';

import { DurationEntity } from 'src/duration/durations.entity';
import { CurrencyEntity } from 'src/finance/currency.entity';
import { CourseService } from './course.service';
import { CourseController } from './course.controller';
import { CourseDurationPriceEntity } from './course-duration-price.entity';
import { CourseEntity } from './course.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CourseEntity,
      InstituteBranchesEntity,
      ServiceEntity,
      CourseDurationPriceEntity,
      DurationEntity,
      CurrencyEntity,
    ]),
  ],
  providers: [CourseService],
  controllers: [CourseController],
})
export class CourseModule {}
