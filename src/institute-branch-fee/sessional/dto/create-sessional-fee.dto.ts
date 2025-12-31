import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDate,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsUUID,
} from 'class-validator';

export class CreateSessionalFeeDto {
  @IsNumber()
  @IsNotEmpty()
  @IsPositive()
  @ApiProperty({
    description: 'sessional fee name',
    example: 'booking fee',
  })
  amount: number;

  @ApiProperty({ required: false, default: true })
  @IsOptional()
  visibility?: boolean;

  @IsDate()
  @Type(() => Date)
  @IsNotEmpty()
  @ApiProperty({
    description: 'start date of the service',
    example: '25-12-2025',
  })
  startDate: Date;

  @IsDate()
  @Type(() => Date)
  @IsNotEmpty()
  @ApiProperty({
    description: 'end date of the service',
    example: '05-01-2026',
  })
  endDate: Date;

  @IsUUID()
  @ApiProperty({ description: 'the uuid of the currency used' })
  currencyId: string;

  @IsUUID()
  @ApiProperty({ description: 'the uuid of the branch used' })
  branchId: string;

  @IsUUID()
  @ApiProperty({ description: 'the uuid of the fee type used' })
  typeId: string;
}
