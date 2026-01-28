import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNumber } from 'class-validator';

export class CustomPackageDiscountInfoDto {
  @ApiProperty({ nullable: true })
  @IsUUID()
  discountId?: string;

  @ApiProperty({ nullable: true })
  @IsNumber()
  discountPercentage?: number;

  @ApiProperty({ nullable: true })
  @IsNumber()
  totalAmountBeforeDiscount?: number;

  @ApiProperty({ nullable: true })
  @IsNumber()
  totalAmountAfterDiscount?: number;
}
