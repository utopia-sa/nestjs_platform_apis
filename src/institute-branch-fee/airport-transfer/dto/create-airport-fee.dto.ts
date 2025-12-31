import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsNotEmpty,
  IsUUID,
  ValidateNested,
} from 'class-validator';
import { AirportTransferFeeItemDto } from './create-airport-transfer-fee-item.dto';

export class CreateAirportTransferFeeDto {
  @IsUUID()
  @IsNotEmpty()
  @ApiProperty()
  instituteBranchId: string;

  @ValidateNested({ each: true })
  @Type(() => AirportTransferFeeItemDto)
  @ArrayMinSize(1)
  @ApiProperty({ type: [AirportTransferFeeItemDto] })
  fees: AirportTransferFeeItemDto[];
}
