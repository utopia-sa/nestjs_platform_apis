import { Module } from '@nestjs/common';
import { PackageService } from './package.service';
import { PackageController } from './package.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PackageEntity } from './entities/package.entity';
import { CourseEntity } from '../course/course.entity';
import { AccommodationEntity } from '../accommodation/accommodation.entity';
import { InstituteBranchesEntity } from '../institute-branch/institute-branch.entity';
import { CourseModule } from '../course/course.module';
import { InstituteBranchesModule } from '../institute-branch/institute-branch.module';
import { AccommodationModule } from '../accommodation/accommodation.module';
import { AirportTransferFeeEntity } from '../institute-branch-fee/airport-transfer/air-port-fee.entity';
import { TravelInsuranceFeeEntity } from '../institute-branch-fee/travel-insurance/travel-insurance-fee.entity';
import { PackageDurationEntity } from './entities/package-duration.entity';
import { PackageDurationMapEntity } from './entities/package-duration-map.entity';
import { PackageQueryService } from './services/package-query.service';
import { PackageMutationService } from './services/package-mutation.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PackageEntity,
      PackageDurationEntity,
      PackageDurationMapEntity,

      CourseEntity,
      AccommodationEntity,

      AirportTransferFeeEntity,
      TravelInsuranceFeeEntity,

      InstituteBranchesEntity,
    ]),
    CourseModule,
    InstituteBranchesModule,
    AccommodationModule,
  ],
  controllers: [PackageController],
  providers: [PackageService, PackageQueryService, PackageMutationService],
})
export class PackageModule {}
