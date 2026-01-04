import { IsNotEmpty, IsNumber, IsPositive, IsUUID, Min } from 'class-validator';

export class CalculatePackagePriceDto {
  @IsUUID()
  @IsNotEmpty()
  packageId: string;

  @IsNumber()
  @IsPositive()
  @IsNotEmpty()
  @Min(1)
  expectedDuration: number;
}
