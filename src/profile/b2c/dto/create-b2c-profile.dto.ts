import { IsString, IsOptional, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateB2CProfileDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  name: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  email?: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  phone?: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  legalName?: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  nationality?: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  age?: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  bio?: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  countryId?: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  cityId?: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  address?: string;
}
