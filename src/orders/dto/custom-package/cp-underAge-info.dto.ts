import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNumber } from 'class-validator';

export class CustomPackageUnderAgeAccommodationInfoDto {
  @ApiProperty({ nullable: true })
  @IsUUID()
  underAgeAccommodationId?: string;

  @ApiProperty({ nullable: true })
  @IsNumber()
  underAgeAccommodationFeeAmount?: number;

  @ApiProperty({ nullable: true })
  @IsNumber()
  convertedUnderAgeAccommodationFeeAmount?: number;

  @ApiProperty({ nullable: true })
  @IsNumber()
  multipliedUnderAgeAccommodationFeeAmount?: number;
}
