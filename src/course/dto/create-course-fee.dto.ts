import { IsNumber, IsString, IsNotEmpty, Min, IsUUID } from 'class-validator';

export class CreateCourseFeeDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  nameAr: string;

  @IsNumber()
  @Min(1)
  fromWeeks: number;

  @IsNumber()
  @Min(2)
  toWeeks: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  amount: number;

  @IsUUID()
  @IsNotEmpty()
  currencyId: string;
}
