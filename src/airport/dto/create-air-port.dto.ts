import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateAirportDto {
  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => value?.trim())
  @ApiProperty({ name: 'name', type: 'string' })
  name: string;

  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => value?.trim())
  @ApiProperty({ name: 'nameAr', type: 'string' })
  nameAr: string;

  @IsBoolean()
  @IsOptional()
  @ApiProperty({ name: 'visibility', type: 'boolean' })
  visibility?: boolean = true;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({ name: 'cityId', type: 'string' })
  cityId: string;
}
