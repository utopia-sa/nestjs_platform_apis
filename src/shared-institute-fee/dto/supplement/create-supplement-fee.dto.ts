import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsNotEmpty, IsNumber, IsUUID } from 'class-validator';

export class CreateCourseSupplementFeeDto {
  @IsUUID()
  @IsNotEmpty()
  @ApiProperty()
  typeId: string;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  amount: number;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  @ApiProperty({ type: 'string', format: 'date' })
  startDate: Date;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  @ApiProperty({ type: 'string', format: 'date' })
  endDate: Date;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty()
  currencyId: string;
}
