import { Module } from '@nestjs/common';
import { PackageService } from './package.service';
import { PackageController } from './package.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PackageEntity } from './entities/package.entity';
import { CourseEntity } from 'src/course/course.entity';
import { AccommodationEntity } from 'src/accommodation/accommodation.entity';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { CourseModule } from 'src/course/course.module';
import { InstituteBranchesModule } from 'src/institute-branch/institute-branch.module';
import { AccommodationModule } from 'src/accommodation/accommodation.module';
import { PackageCourseFeeEntity } from './entities/package-course-fee.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PackageEntity,
      PackageCourseFeeEntity,
      CourseEntity,
      AccommodationEntity,
      InstituteBranchesEntity,
    ]),
    CourseModule,
    InstituteBranchesModule,
    AccommodationModule,
  ],
  controllers: [PackageController],
  providers: [PackageService],
})
export class PackageModule {}
