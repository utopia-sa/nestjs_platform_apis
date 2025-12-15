import { IsNotEmpty, IsOptional, IsString, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';

export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => value?.trim())
  @Matches(/^[\w\s-]+$/, {
    message:
      'Category name can only contain letters, numbers, spaces, dashes, and underscores.',
  })
  @ApiProperty({
    example: 'Language Admission', //eg Language Admission,Academic Admission
    description: 'Name of the category',
  })
  name: string;

  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => value?.trim())
  @Matches(/^[\w\s-]+$/, {
    message:
      'Category name can only contain letters, numbers, spaces, dashes, and underscores.',
  })
  @ApiProperty({
    example: 'تقديم للغات',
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
