import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { SubCategoryEntity } from 'src/sub-category/sub-category.entity';
import { CurrencyEntity } from '../finance/currency.entity';
import { CourseService } from './services/course.service';
import { CourseFeeService } from './services/course-fee.service';
import { CourseSearchService } from './services/course-search.service';
import { CourseController } from './course.controller';

import { CourseEntity } from './course.entity';
import { CourseFeeEntity } from './course-fee.entity';
import { IntervalFeeMangerModule } from 'src/interval-fee-manger/interval-fee-manger.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CourseEntity,
      CourseFeeEntity,
      InstituteBranchesEntity,
      SubCategoryEntity,
      CurrencyEntity,
    ]),
    IntervalFeeMangerModule,
  ],
  providers: [CourseService, CourseFeeService, CourseSearchService],
  controllers: [CourseController],
})
export class CourseModule {}
