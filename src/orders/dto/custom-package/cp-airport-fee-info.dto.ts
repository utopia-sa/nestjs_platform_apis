import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { MoneyTotalDetailDto } from '../../../finance/dto/money-total-detail.dto';

export class CustomPackageAirportInfoDto {
  @ApiProperty({ nullable: false })
  @IsUUID()
  @IsNotEmpty()
  airportFeeId: string;

  @ApiProperty()
  @ValidateNested()
  @Type(() => MoneyTotalDetailDto)
  @IsOptional()
  price?: MoneyTotalDetailDto;
}
