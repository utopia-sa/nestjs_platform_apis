import { IsUUID, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdateCityArabicNameDto {
  @IsUUID()
  @IsNotEmpty()
  cityId: string;

  @IsString()
  nameAr: string;
}
