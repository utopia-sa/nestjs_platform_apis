import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class ConvertMoneyDto {
  @IsString()
  @IsNotEmpty()
  from: string;

  @IsString()
  @IsNotEmpty()
  to: string;

  @IsNumber()
  @IsNotEmpty()
  amount: number;
}
