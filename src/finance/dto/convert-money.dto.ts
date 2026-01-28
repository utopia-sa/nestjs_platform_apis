import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class ConvertMoneyDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'currency symbol' })
  from: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'currency symbol' })
  to: string;

  // @IsNumber()
  // @IsNotEmpty()
  // @ApiProperty()
  // amount: number;
}
