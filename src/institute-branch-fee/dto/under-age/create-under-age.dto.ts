import {
  IsNumber,
  IsPositive,
  IsInt,
  Min,
  IsUUID,
  IsNotEmpty,
} from 'class-validator';

export class CreateCourseUnderAgeFeeDto {
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @IsNotEmpty()
  amount: number;

  @IsInt()
  @Min(1)
  @IsNotEmpty()
  maxAge: number;

  @IsUUID()
  @IsNotEmpty()
  currencyId: number;
}
