import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';

import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { SubCategoryEntity } from 'src/sub-category/sub-category.entity';

// import { DurationEntity } from 'src/duration/durations.entity';
import { CurrencyEntity } from '../finance/currency.entity';
import { CourseService } from './course.service';
import { CourseController } from './course.controller';

import { CourseEntity } from './course.entity';
import { CourseFeeEntity } from './course-fee.entity';
import { IntervalFeeMangerModule } from 'src/interval-fee-manger/interval-fee-manger.module';
// import { CourseFeeEntity } from './sub-entities/course-fee.entity';
// import { CourseFixedFeeTypeEntity } from './sub-entities/extra-fees/fixed/course-fixed-fee-types.entity';
// import { CourseFixedFeeEntity } from './sub-entities/extra-fees/fixed/course-fixed-fee.entity';
// import { CourseSupplementFeeTypeEntity } from './sub-entities/extra-fees/supplement/course-supplement-fee-types.entity';
// import { CourseSupplementFeeEntity } from './sub-entities/extra-fees/supplement/course-supplement-fee.entity';
// import { CourseUnderAgeFeeEntity } from './sub-entities/extra-fees/under-age/course-under-age-fee.entity';
// import { CourseDurationPriceEntity } from './sub-entities/course-duration-price.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CourseEntity,
      CourseFeeEntity,
      // Other entities
      InstituteBranchesEntity,
      SubCategoryEntity,
      // CourseDurationPriceEntity,
      // DurationEntity,
      CurrencyEntity,
    ]),
    IntervalFeeMangerModule,
  ],
  providers: [CourseService],
  controllers: [CourseController],
})
export class CourseModule {}
