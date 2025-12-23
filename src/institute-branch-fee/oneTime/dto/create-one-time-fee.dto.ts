import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsUUID } from 'class-validator';

export class CreateOneTimeFeeDto {
  @IsNumber()
  @ApiProperty()
  amount: number;

  @IsUUID()
  @ApiProperty()
  typeId: string;

  @IsUUID()
  @ApiProperty()
  currencyId: string;

  @IsUUID()
  @ApiProperty()
  instituteBranchId: string;
}
