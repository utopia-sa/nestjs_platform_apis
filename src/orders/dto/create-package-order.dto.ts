import { ApiProperty } from '@nestjs/swagger';
import {
  IsDate,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsUUID,
  ValidateNested,
} from 'class-validator';
import { CustomPackageCourseInfoDto } from './custom-package/cp-course-info.dto';
import { Transform, Type } from 'class-transformer';
import { CustomPackageDurationInfoDto } from './custom-package/cp-duration-info.dto';
import { CustomPackageAccommodationInfoDto } from './custom-package/cp-accommodation-info.dto';
import { CustomPackageTravelInsuranceInfoDto } from './custom-package/cp-travel-insurance-info.dto';
import { CustomPackageAirportInfoDto } from './custom-package/cp-airport-fee-info.dto';
import { CustomPackageInfoDto } from './custom-package/cp-package-info.dto';
import { CustomPackageSessionalFeeInfoDto } from './custom-package/cp-sessional-fee-info.dto';
import { CustomPackageOneTimeFeeInfoDto } from './custom-package/cp-one-time-fee-info.dto';
import { CustomPackageDiscountInfoDto } from './custom-package/cp-discount-info.dto';
import { CustomPackageUnderAgeAccommodationInfoDto } from './custom-package/cp-underAge-info.dto';
import { MoneyDetailDto } from '../../finance/dto/money-detail.dto';
import { MoneyTotalDetailDto } from 'src/finance/dto/money-total-detail.dto';

export class CreatePackageOrderDto {
  // @Column()
  @IsOptional()
  @ApiProperty()
  clientFullName?: string;

  // @Column({ nullable: true })
  @IsOptional()
  @ApiProperty()
  clientEmail?: string;

  // @Column()
  @IsOptional()
  @ApiProperty()
  clientPhone?: string;

  @ApiProperty()
  @ValidateNested()
  @Type(() => CustomPackageCourseInfoDto)
  @IsNotEmpty()
  course: CustomPackageCourseInfoDto;

  // @ApiProperty()
  // @ValidateNested()
  // @Type(() => CustomPackageDurationInfoDto)
  // duration: CustomPackageDurationInfoDto;

  @ApiProperty({ nullable: false })
  @IsNumber()
  @IsNotEmpty()
  durationNumberOfWeeks: number;

  @ApiProperty({ default: 0 })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => value ?? 0)
  age: number = 0;

  @ApiProperty()
  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  startingDate: Date;

  @ApiProperty()
  @ValidateNested()
  @Type(() => MoneyTotalDetailDto)
  @IsOptional()
  finalTotal?: MoneyTotalDetailDto;

  @ApiProperty()
  @ValidateNested()
  @Type(() => CustomPackageInfoDto)
  @IsOptional()
  packageContainer?: CustomPackageInfoDto;

  @ApiProperty({ required: false })
  @ValidateNested()
  @Type(() => CustomPackageAccommodationInfoDto)
  @IsOptional()
  accommodation?: CustomPackageAccommodationInfoDto;

  @ApiProperty({ required: false })
  @ValidateNested()
  @Type(() => CustomPackageUnderAgeAccommodationInfoDto)
  @IsOptional()
  underAgeAccommodation?: CustomPackageUnderAgeAccommodationInfoDto;

  @ApiProperty({ required: false })
  @ValidateNested()
  @Type(() => CustomPackageTravelInsuranceInfoDto)
  @IsOptional()
  travelInsurance?: CustomPackageTravelInsuranceInfoDto;

  @ApiProperty({ required: false })
  @ValidateNested()
  @Type(() => CustomPackageAirportInfoDto)
  @IsOptional()
  airport?: CustomPackageAirportInfoDto;

  // @ApiProperty({ required: false })
  // @ValidateNested()
  // @Type(() => CustomPackageOneTimeFeeInfoDto)
  // oneTime?: CustomPackageOneTimeFeeInfoDto;

  @ApiProperty({ required: false, type: CustomPackageOneTimeFeeInfoDto })
  @IsOptional()
  oneTime?: CustomPackageOneTimeFeeInfoDto;

  @ApiProperty({ required: false })
  // @ValidateNested()
  // @Type(() => CustomPackageSessionalFeeInfoDto)
  @IsOptional()
  sessional?: CustomPackageSessionalFeeInfoDto;

  @ApiProperty({ required: false })
  @ValidateNested()
  @Type(() => CustomPackageDiscountInfoDto)
  @IsOptional()
  discount?: CustomPackageDiscountInfoDto;

  @ApiProperty()
  @IsNotEmpty()
  @IsUUID()
  fromCurrency: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsUUID()
  toCurrency: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsUUID()
  rateId: string;
}
