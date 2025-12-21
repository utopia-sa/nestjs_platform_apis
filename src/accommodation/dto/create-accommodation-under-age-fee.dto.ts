import { IsNotEmpty, IsNumber, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAccommodationUnderAgeFeeDto {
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
  currencyId: string;
}
