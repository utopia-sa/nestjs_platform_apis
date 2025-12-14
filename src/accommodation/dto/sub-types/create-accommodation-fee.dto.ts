import {
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsUUID,
} from 'class-validator';

export class CreateAccommodationFeeDto {
  @IsNotEmpty()
  @IsUUID()
  feeType: string;

  @IsNumber()
  amount: number;

  @IsNotEmpty()
  @IsUUID()
  currency: string;

  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;

  @IsBoolean()
  isCalcPerWeek: boolean;
}
