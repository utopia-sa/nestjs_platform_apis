import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumber,
  IsDateString,
  IsPositive,
  Max,
} from 'class-validator';

export class CreateDiscountBranchDto {
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @IsNotEmpty()
  @Max(100)
  @ApiProperty()
  percentage: number;

  @IsNotEmpty()
  @IsDateString()
  @Max(100)
  @ApiProperty()
  startDate: Date;

  @IsNotEmpty()
  @IsDateString()
  @ApiProperty()
  endDate: Date;

  @IsNotEmpty()
  @ApiProperty()
  instituteBranchId: string;
}
