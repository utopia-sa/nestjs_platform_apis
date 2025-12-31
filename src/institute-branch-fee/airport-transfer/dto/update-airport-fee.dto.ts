import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsOptional, IsNumber, IsPositive } from 'class-validator';

export class UpdateAirportTransferFeeDto {
  @IsUUID()
  @IsOptional()
  @ApiProperty()
  instituteBranchId?: string;

  @IsUUID()
  @IsOptional()
  @ApiProperty()
  typeId?: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @IsOptional()
  @ApiProperty()
  amount?: number;

  @IsUUID()
  @IsOptional()
  @ApiProperty()
  currencyId?: string;

  @IsUUID()
  @IsOptional()
  @ApiProperty()
  airportId?: string;
}
