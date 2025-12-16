import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';

import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { SubCategoryEntity } from 'src/sub-category/sub-category.entity';

// import { DurationEntity } from 'src/duration/durations.entity';
import { CurrencyEntity } from 'src/finance/currency.entity';
import { CourseService } from './course.service';
import { CourseController } from './course.controller';

import { CourseEntity } from './course.entity';
<<<<<<< HEAD
import { PackageEntity } from 'src/package/entities/package.entity';
import { PackageModule } from 'src/package/package.module';
=======
import { CourseFeeEntity } from './sub-entities/course-fee.entity';
import { CourseFixedFeeEntity } from './sub-entities/extra-fees/fixed/course-fixed-fee.entity';
import { CourseFixedFeeTypeEntity } from './sub-entities/extra-fees/fixed/course-fixed-fee-types.entity';
import { CourseSupplementFeeEntity } from './sub-entities/extra-fees/supplement/course-supplement-fee.entity';
import { CourseSupplementFeeTypeEntity } from './sub-entities/extra-fees/supplement/course-supplement-fee-types.entity';
import { CourseUnderAgeFeeEntity } from './sub-entities/extra-fees/under-age/course-under-age-fee.entity';
>>>>>>> 52f1c5d124a94298a40b4be89e53361b3c3e3be7
// import { CourseDurationPriceEntity } from './sub-entities/course-duration-price.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CourseEntity,
      CourseFeeEntity,
      CourseFixedFeeTypeEntity,
      CourseFixedFeeEntity,
      CourseSupplementFeeTypeEntity,
      CourseSupplementFeeEntity,
      CourseUnderAgeFeeEntity,
      // Other entities
      InstituteBranchesEntity,
      SubCategoryEntity,
<<<<<<< HEAD
      // CourseDurationPriceEntity,
      DurationEntity,
      CurrencyEntity
=======
      CurrencyEntity,
>>>>>>> 52f1c5d124a94298a40b4be89e53361b3c3e3be7
    ]),
  ],
  providers: [CourseService],
  controllers: [CourseController],
})
export class CourseModule { }
