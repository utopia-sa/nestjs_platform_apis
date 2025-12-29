import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsUUID } from 'class-validator';

export class CreateOneTimeFeeDto {
  @IsNumber()
  @ApiProperty()
  amount: number;

  @IsUUID()
  @ApiProperty()
  typeId: string;

  @ApiProperty()
  @IsOptional()
  visibility?: boolean;

  @IsUUID()
  @ApiProperty()
  currencyId: string;

  @IsUUID()
  @ApiProperty()
  instituteBranchId: string;
}
