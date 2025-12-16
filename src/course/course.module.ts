import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';

import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { SubCategoryEntity } from 'src/sub-category/sub-category.entity';

import { DurationEntity } from 'src/duration/durations.entity';
import { CurrencyEntity } from 'src/finance/currency.entity';
import { CourseService } from './course.service';
import { CourseController } from './course.controller';

import { CourseEntity } from './course.entity';
import { PackageEntity } from 'src/package/entities/package.entity';
import { PackageModule } from 'src/package/package.module';
// import { CourseDurationPriceEntity } from './sub-entities/course-duration-price.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CourseEntity,
      InstituteBranchesEntity,
      SubCategoryEntity,
      // CourseDurationPriceEntity,
      DurationEntity,
      CurrencyEntity
    ]),
  ],
  providers: [CourseService],
  controllers: [CourseController],
})
export class CourseModule { }
