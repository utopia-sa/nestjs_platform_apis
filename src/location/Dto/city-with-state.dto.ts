import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CityWithStateDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  countryId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  cityName: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  cityId?: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  cityNameAr?: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  stateName: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  stateCode: string;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty()
  isEnabled: boolean;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  compositeKey: string;
}


