import { IsNotEmpty, IsNumber, IsString, IsUUID, Min } from 'class-validator';

export class CreatePackageDuration {
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  durationId: string;

  @IsString()
  @IsNotEmpty()
  @IsUUID()
  currencyId: string;

  @IsNumber()
  @Min(0)
  price: number;
}
