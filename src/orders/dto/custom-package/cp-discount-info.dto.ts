import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { DiscountPriceInfoDto } from './discount-base.dto';
import { CustomPackageInstituteDiscountInfoDto } from './discount-institue.dto';


export class CustomPackageDiscountInfoDto {


  @ApiProperty({ type: () => CustomPackageInstituteDiscountInfoDto })
  @ValidateNested()
  @Type(() => CustomPackageInstituteDiscountInfoDto)
  @IsOptional()
  institute?: CustomPackageInstituteDiscountInfoDto;

  @ApiProperty({ type: () => DiscountPriceInfoDto })
  @ValidateNested()
  @Type(() => DiscountPriceInfoDto)
  @IsOptional()
  agent?: DiscountPriceInfoDto;
}
