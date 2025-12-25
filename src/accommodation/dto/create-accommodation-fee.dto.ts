import { IsNotEmpty, IsNumber, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAccommodationFeeDto {
  @ApiProperty({
    description: 'Fee amount',
    example: 250.0,
  })
  @IsNumber()
  amount: number;

  // @ApiProperty({
  //   description: 'UUID of the currency',
  //   example: 'c73e0d8d-6a3b-4b70-95e7-e6f3b8e604b8',
  // })
  // @IsNotEmpty()
  // @IsUUID()
  // currencyId: string;

  @ApiProperty({
    description: 'Start date for the fee (ISO 8601 date string)',
    example: '2024-06-01',
  })
  @IsNumber()
  fromWeeks: number;

  @ApiProperty({
    description: 'End date for the fee (ISO 8601 date string)',
    example: '2024-06-30',
  })
  @IsNumber()
  toWeeks: number;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({
    example: 'c73e0d8d-6a3b-4b70-95e7-e6f3b8e604b8',
    description: 'currency Id',
  })
  currencyId: string;
}
