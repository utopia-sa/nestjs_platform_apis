import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { MoneyDetailDto } from '../../../finance/dto/money-detail.dto';

export class CustomPackageSessionalFeeInfoDto {
  @ApiProperty({ type: [String], nullable: true })
  @IsUUID('all', { each: true })
  @IsOptional()
  sessionalFeeIds?: string[];

  @ApiProperty()
  @ValidateNested()
  @Type(() => MoneyDetailDto)
  @IsOptional()
  price?: MoneyDetailDto;
}
