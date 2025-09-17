import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Language',
    description: 'Name of the category',
  })
  name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'اللغات',
    description: 'Name of the category in Arabic',
  })
  nameAr: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'language category for various courses',
    description: 'Description of the category',
  })
  description?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'فئة اللغات لمختلف الدورات',
    description: 'Description of the category in Arabic',
  })
  descriptionAr?: string;
}
