import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNumber } from 'class-validator';

export class CustomPackageAccommodationInfoDto {
  @ApiProperty({ nullable: true })
  @IsUUID()
  accommodationId?: string;

  @ApiProperty({ nullable: true })
  @IsNumber()
  accommodationFeeAmount?: number;

  @ApiProperty({ nullable: true })
  @IsNumber()
  convertedAccommodationFeeAmount?: number;

  @ApiProperty({ nullable: true })
  @IsNumber()
  multipliedAccommodationFeeAmount?: number;
}
