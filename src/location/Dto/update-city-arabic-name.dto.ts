import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNotEmpty, IsString } from 'class-validator';

export class UpdateCityArabicNameDto {
  @IsUUID()
  @IsNotEmpty()
  @ApiProperty()
  cityId: string;

  @IsString()
  @ApiProperty()
  nameAr: string;
}
