import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { MoneyTotalDetailDto } from '../../../finance/dto/money-total-detail.dto';

export class CustomPackageOneTimeFeeInfoDto {
  @ApiProperty({ type: String, nullable: false })
  @IsUUID()
  oneTimeFeeId: string;

  @ApiProperty()
  @ValidateNested()
  @Type(() => MoneyTotalDetailDto)
  price: MoneyTotalDetailDto;
}
