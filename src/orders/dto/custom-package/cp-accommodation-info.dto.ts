import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { MoneyDetailDto } from '../../../finance/dto/money-detail.dto';

export class CustomPackageAccommodationInfoDto {
  @ApiProperty({ nullable: true })
  @IsUUID()
  @IsOptional()
  accommodationId?: string;

  @ApiProperty()
  @ValidateNested()
  @Type(() => MoneyDetailDto)
  @IsOptional()
  price?: MoneyDetailDto;
}
