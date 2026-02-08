import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNumber } from 'class-validator';

export class CustomPackageTravelInsuranceInfoDto {
  @ApiProperty({ nullable: true })
  @IsUUID()
  travelInsuranceId?: string;

  @ApiProperty({ nullable: true })
  @IsUUID()
  travelInsuranceFeeId?: string;

  @ApiProperty({ nullable: true })
  @IsNumber()
  travelInsuranceFeeAmount?: number; // Optional

  @ApiProperty({ nullable: true })
  @IsNumber()
  convertedTravelInsuranceFeeAmount?: number; // Optional

  @ApiProperty({ nullable: true })
  @IsNumber()
  multipliedTravelInsuranceFeeAmount?: number;
}
