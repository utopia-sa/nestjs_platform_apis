import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNumber } from 'class-validator';

export class CustomPackageDiscountInfoDto {
  @ApiProperty({ nullable: true })
  @IsUUID()
  discountId?: string;

  @ApiProperty({ nullable: true })
  @IsNumber()
  instituteDiscountPercentage?: number;

  @ApiProperty({ nullable: true })
  @IsNumber()
  instituteDiscountAmount?: number;

  @ApiProperty({ nullable: true })
  @IsNumber()
  agentDiscountPercentage?: number;

  @ApiProperty({ nullable: true })
  @IsNumber()
  agentDiscountAmount?: number;
}
