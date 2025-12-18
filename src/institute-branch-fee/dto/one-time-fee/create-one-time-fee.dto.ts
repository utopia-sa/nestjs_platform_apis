import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsUUID } from 'class-validator';

export class CreateOneTimeFeeDto {
  @IsUUID()
  @IsNotEmpty()
  @ApiProperty()
  typeId: string;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  amount: number;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty()
  currencyId: string;
}
