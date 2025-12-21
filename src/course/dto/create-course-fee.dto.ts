import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsNotEmpty, Min, IsUUID } from 'class-validator';

export class CreateCourseFeeDto {
  @IsNumber()
  @Min(1)
  @ApiProperty({ example: 1, description: 'number of weeks' })
  fromWeeks: number;

  @IsNumber()
  @Min(2)
  @ApiProperty({ example: 4, description: 'number of weeks' })
  toWeeks: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @ApiProperty({ example: 250, description: 'amount of the course' })
  amount: number;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({
    example: 'c73e0d8d-6a3b-4b70-95e7-e6f3b8e604b8',
    description: 'currency Id',
  })
  currencyId: string;
}
