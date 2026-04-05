import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { MoneyTotalDetailDto } from '../../../finance/dto/money-total-detail.dto';

export class CustomPackageUnderAgeAccommodationInfoDto {
  @ApiProperty({ nullable: true })
  @IsUUID()
  @IsOptional()
  underAgeAccommodationId?: string;

  @ApiProperty()
  @ValidateNested()
  @Type(() => MoneyTotalDetailDto)
  @IsOptional()
  price?: MoneyTotalDetailDto;
}
