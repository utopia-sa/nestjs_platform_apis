import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID, IsNumber } from 'class-validator';

export class CustomPackageAirportInfoDto {
  @ApiProperty({ nullable: false })
  @IsUUID()
  @IsNotEmpty()
  airportFeeId: string;

  @ApiProperty({ nullable: false })
  @IsNumber()
  @IsNotEmpty()
  airportFeeAmount: number;

  @ApiProperty({ nullable: false })
  @IsNumber()
  @IsNotEmpty()
  convertedAirportFeeAmount: number;

  @ApiProperty({ nullable: false })
  @IsNumber()
  @IsNotEmpty()
  multipliedAirportFeeAmount: number;
}
