import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsNumber,
  IsNotEmpty,
  Min,
  IsPositive,
  IsUUID,
} from 'class-validator';

export class CreateTravelInsuranceFeeDto {
  @IsInt()
  @IsNotEmpty()
  @Min(1)
  @ApiProperty()
  fromWeeks: number;

  @IsInt()
  @IsNotEmpty()
  @Min(2)
  @ApiProperty()
  toWeeks: number;

  @IsNumber({}, { message: 'amount must be a number' })
  @IsNotEmpty()
  @IsPositive()
  @ApiProperty()
  amount: number;

  @IsNotEmpty()
  @IsUUID()
  @ApiProperty()
  currencyId: string;

  // Optionally include: isCalcPerWeek?: boolean;
}
