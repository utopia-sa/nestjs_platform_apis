import {
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsUUID,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAccommodationFeeDto {
  @ApiProperty({
    description: 'UUID of the accommodation fee type',
    example: 'b6a8d5e2-3d70-4d01-a807-815e659f4708',
  })
  @IsNotEmpty()
  @IsUUID()
  feeType: string;

  @ApiProperty({
    description: 'Fee amount',
    example: 250.0,
  })
  @IsNumber()
  amount: number;

  @ApiProperty({
    description: 'UUID of the currency',
    example: 'c73e0d8d-6a3b-4b70-95e7-e6f3b8e604b8',
  })
  @IsNotEmpty()
  @IsUUID()
  currency: string;

  @ApiProperty({
    description: 'Start date for the fee (ISO 8601 date string)',
    example: '2024-06-01',
  })
  @IsDateString()
  startDate: string;

  @ApiProperty({
    description: 'End date for the fee (ISO 8601 date string)',
    example: '2024-06-30',
  })
  @IsDateString()
  endDate: string;

  @ApiProperty({
    description: 'True if the fee is calculated per week, false otherwise',
    example: true,
  })
  @IsBoolean()
  isCalcPerWeek: boolean;
}
