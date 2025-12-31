import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsInt,
  IsNumber,
  IsNotEmpty,
  Min,
  IsPositive,
  IsUUID,
  IsOptional,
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

  @ApiProperty({ required: false, default: true })
  @IsOptional()
  visibility?: boolean;

  @IsNumber()
  @ApiProperty({
    description: 'Fee amount',
    example: 250.0,
  })
  @Type(() => Number)
  @IsPositive()
  amount: number;

  @IsNotEmpty()
  @IsUUID()
  @ApiProperty()
  currencyId: string;

  // Optionally include: isCalcPerWeek?: boolean;
}
