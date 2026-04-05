import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class DiscountPriceInfoDto {
  @ApiProperty()
  @IsOptional()
  percentage?: number;

  @ApiProperty()
  @IsOptional()
  foreignAmount?: number;

  @ApiProperty()
  @IsOptional()
  sarAmount?: number;
}

export class CustomPackageDiscountInfoDto {
  @ApiProperty({ nullable: true })
  @IsUUID()
  @IsOptional()
  discountId?: string;

  @ApiProperty({ type: () => DiscountPriceInfoDto })
  @ValidateNested()
  @Type(() => DiscountPriceInfoDto)
  @IsOptional()
  institute?: DiscountPriceInfoDto;

  @ApiProperty({ type: () => DiscountPriceInfoDto })
  @ValidateNested()
  @Type(() => DiscountPriceInfoDto)
  @IsOptional()
  agent?: DiscountPriceInfoDto;
}
