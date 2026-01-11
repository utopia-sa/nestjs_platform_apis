import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNumber } from 'class-validator';

export class CustomPackageAirportInfoDto {
  @ApiProperty({ nullable: true })
  @IsUUID()
  airportFeeId?: string;

  @ApiProperty({ nullable: true })
  @IsNumber()
  airportFeeAmount?: number;
}
