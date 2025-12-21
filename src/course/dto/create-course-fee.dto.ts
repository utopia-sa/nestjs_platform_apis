import {
  IsNumber,
  IsString,
  IsNotEmpty,
  Min,
  IsUUID,
  IsOptional,
} from 'class-validator';

export class CreateCourseFeeDto {
  @IsString()
  // @IsNotEmpty()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  nameAr?: string;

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
