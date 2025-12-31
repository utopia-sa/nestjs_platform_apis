import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsPositive, IsUUID, IsNotEmpty } from 'class-validator';

export class AirportTransferFeeItemDto {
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
