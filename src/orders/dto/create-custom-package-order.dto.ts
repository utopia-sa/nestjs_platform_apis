import { ApiProperty } from '@nestjs/swagger';
import { ValidateNested } from 'class-validator';
import { CustomPackageCourseInfoDto } from './custom-package/cp-course-info.dto';
import { Type } from 'class-transformer';
import { CustomPackageDurationInfoDto } from './custom-package/cp-duration-info.dto';
import { CustomPackageAccommodationInfoDto } from './custom-package/cp-accommodation-info.dto';
import { CustomPackageTravelInsuranceInfoDto } from './custom-package/cp-travel-insurance-info.dto';
import { CustomPackageAirportInfoDto } from './custom-package/cp-travel-insurance-info.dto copy';

export class CreateCustomPackageOrderDto {
  @ApiProperty()
  @ValidateNested()
  @Type(() => CustomPackageCourseInfoDto)
  course: CustomPackageCourseInfoDto;

  @ApiProperty()
  @ValidateNested()
  @Type(() => CustomPackageDurationInfoDto)
  duration: CustomPackageDurationInfoDto;

  @ApiProperty({ required: false })
  @ValidateNested()
  @Type(() => CustomPackageAccommodationInfoDto)
  accommodation?: CustomPackageAccommodationInfoDto;

  @ApiProperty({ required: false })
  @ValidateNested()
  @Type(() => CustomPackageTravelInsuranceInfoDto)
  travelInsurance?: CustomPackageTravelInsuranceInfoDto;

  @ApiProperty({ required: false })
  @ValidateNested()
  @Type(() => CustomPackageAirportInfoDto)
  airport?: CustomPackageAirportInfoDto;
}
