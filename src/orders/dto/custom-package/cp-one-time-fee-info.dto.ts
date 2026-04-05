import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { MoneyTotalDetailDto } from '../../../finance/dto/money-total-detail.dto';

export class CustomPackageOneTimeFeeInfoDto {
  @ApiProperty({ type: [String], nullable: true })
  @IsUUID('all', { each: true })
  @IsOptional()
  oneTimeFeeIds?: string[];

  @ApiProperty()
  @ValidateNested()
  @Type(() => MoneyTotalDetailDto)
  @IsOptional()
  price?: MoneyTotalDetailDto;
}
