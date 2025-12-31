import { ApiProperty } from '@nestjs/swagger';

import { IsNotEmpty, IsNumber, IsPositive, IsUUID } from 'class-validator';

export class CreateAirportTransferFeeDto {
  @IsUUID()
  @IsNotEmpty()
  @ApiProperty()
  instituteBranchId: string;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty()
  typeId: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @ApiProperty()
  amount: number;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty()
  currencyId: string;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty()
  airportId: string;
}
