import {
  IsInt,
  IsNumber,
  IsNotEmpty,
  Min,
  IsPositive,
  IsUUID,
} from 'class-validator';

export class CreateTravelInsuranceFeeDto {
  @IsInt()
  @IsNotEmpty()
  @Min(1)
  fromWeeks: number;

  @IsInt()
  @IsNotEmpty()
  @Min(2)
  toWeeks: number;

  @IsNumber({}, { message: 'amount must be a number' })
  @IsNotEmpty()
  @IsPositive()
  amount: number;

  @IsNotEmpty()
  @IsUUID()
  currencyId: string;

  // Optionally include: isCalcPerWeek?: boolean;
}
