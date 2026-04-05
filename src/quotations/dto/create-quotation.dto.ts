import { ApiProperty } from '@nestjs/swagger';
import {
  IsDate,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  ValidateNested,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { CustomPackageCourseInfoDto } from '../../orders/dto/custom-package/cp-course-info.dto';
import { CustomPackageDurationInfoDto } from '../../orders/dto/custom-package/cp-duration-info.dto';
import { CustomPackageAccommodationInfoDto } from '../../orders/dto/custom-package/cp-accommodation-info.dto';
import { CustomPackageTravelInsuranceInfoDto } from '../../orders/dto/custom-package/cp-travel-insurance-info.dto';
import { CustomPackageAirportInfoDto } from '../../orders/dto/custom-package/cp-airport-fee-info.dto';
import { CustomPackageInfoDto } from '../../orders/dto/custom-package/cp-package-info.dto';
import { CustomPackageSessionalFeeInfoDto } from '../../orders/dto/custom-package/cp-sessional-fee-info.dto';
import { CustomPackageOneTimeFeeInfoDto } from '../../orders/dto/custom-package/cp-one-time-fee-info.dto';
import { CustomPackageDiscountInfoDto } from '../../orders/dto/custom-package/cp-discount-info.dto';
import { CustomPackageUnderAgeAccommodationInfoDto } from '../../orders/dto/custom-package/cp-underAge-info.dto';

export class CreateQuotationDto {
  @ApiProperty()
  @IsString()
  clientFullName: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  clientEmail?: string;

  @ApiProperty()
  @IsString()
  clientPhone: string;

  @ApiProperty()
  @ValidateNested()
  @Type(() => CustomPackageCourseInfoDto)
  @IsNotEmpty()
  course: CustomPackageCourseInfoDto;

  @ApiProperty()
  @ValidateNested()
  @Type(() => CustomPackageDurationInfoDto)
  duration: CustomPackageDurationInfoDto;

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
  @IsNumber()
  @IsNotEmpty()
  totalInBase: number;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  totalConverted: number;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  totalPrice: number;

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

  @ApiProperty({ required: false, type: CustomPackageOneTimeFeeInfoDto })
  @IsOptional()
  oneTime?: CustomPackageOneTimeFeeInfoDto;

  @ApiProperty({ required: false })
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
