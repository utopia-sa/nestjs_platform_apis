import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';
import { MoneyTotalDetailDto } from './money-total-detail.dto';

/**
 * A DTO to match the MoneyDetail embedded entity structure.
 */
export class MoneyDetailDto extends MoneyTotalDetailDto {
  @ApiProperty({ default: 0 })
  @IsNumber()
  @IsOptional()
  foreignAmount: number = 0;

  @ApiProperty({ default: 0 })
  @IsNumber()
  @IsOptional()
  sarAmount: number = 0;

  // @ApiProperty({ default: 0 })
  // @IsNumber()
  // @IsOptional()
  // totalForeignAmount: number = 0;

  // @ApiProperty({ default: 0 })
  // @IsNumber()
  // @IsOptional()
  // totalSarAmount: number = 0;
}
