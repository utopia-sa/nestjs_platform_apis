import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, ValidateNested } from 'class-validator';
import { CustomPackageCourseInfoDto } from './custom-package/cp-course-info.dto';
import { Type } from 'class-transformer';
import { CustomPackageDurationInfoDto } from './custom-package/cp-duration-info.dto';
import { CustomPackageAccommodationInfoDto } from './custom-package/cp-accommodation-info.dto';
import { CustomPackageTravelInsuranceInfoDto } from './custom-package/cp-travel-insurance-info.dto';
import { CustomPackageAirportInfoDto } from './custom-package/cp-airport-fee-info.dto';
import { CustomPackageInfoDto } from './custom-package/cp-package-info.dto';
import { CustomPackageSessionalFeeInfoDto } from './custom-package/cp-sessional-fee-info.dto';
import { CustomPackageOneTimeFeeInfoDto } from './custom-package/cp-one-time-fee-info.dto';

export class CreatePackageOrderDto {
  @ApiProperty()
  @ValidateNested()
  @Type(() => CustomPackageInfoDto)
  packageContainer?: CustomPackageInfoDto;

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

  @ApiProperty({ required: false })
  @ValidateNested()
  @Type(() => CustomPackageSessionalFeeInfoDto)
  sessional?: CustomPackageSessionalFeeInfoDto;

  // @ApiProperty({ required: false })
  // @ValidateNested()
  // @Type(() => CustomPackageOneTimeFeeInfoDto)
  // oneTime?: CustomPackageOneTimeFeeInfoDto;

  @ApiProperty({ required: false, type: CustomPackageOneTimeFeeInfoDto })
  // @ValidateNested({ each: true })
  // @Type(() => CustomPackageOneTimeFeeInfoDto)
  oneTime?: CustomPackageOneTimeFeeInfoDto;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  age: number;

  @ApiProperty()
  startingDate: Date;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  totalPrice: number;
}
