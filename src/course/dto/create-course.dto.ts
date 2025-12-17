import {
  IsString,
  IsOptional,
  IsBoolean,
  IsNotEmpty,
  IsUUID,
  IsNumber,
  Matches,
  IsDateString,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

import { CreateCourseFeeDto } from './create-course-fee.dto';

export class CreateCourseDto {
  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => value?.trim())
  // @Matches(/^[\w\s-]+$/, {
  //   message:
  //     'Category name can only contain letters, numbers, spaces, dashes, and underscores.',
  // })
  @ApiProperty({
    example: 'GE 15 – Standard General English',
    description: 'The name of the course.',
  })
  name: string;

  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => value?.trim())
  // @Matches(/^[\w\s-]+$/, {
  //   message:
  //     'Category name can only contain letters, numbers, spaces, dashes, and underscores.',
  // })
  @ApiPropertyOptional({
    example: 'باقة مميزة',
    description: 'The Arabic name of the course.',
  })
  nameAr?: string;

  @ApiPropertyOptional({
    example: 'Full access to gym and pool.',
    description: 'Description of the course.',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({
    example: 'دخول كامل لصالة الألعاب الرياضية والمسبح.',
    description: 'Arabic description.',
  })
  @IsString()
  @IsOptional()
  descriptionAr?: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether the course is visible.',
  })
  @IsBoolean()
  @IsOptional()
  visibility?: boolean = true;

  @IsNotEmpty()
  @IsNumber()
  hoursPerWeek: number;

  @IsNotEmpty()
  @IsNumber()
  lessonsPerWeek: number;

  @ApiPropertyOptional({
    example: '2024-07-01',
    description: 'The starting date of the course (YYYY-MM-DD).',
  })
  @IsDateString()
  // @IsOptional()
  startingDate: string;

  @ApiPropertyOptional({
    example: '2024-09-30',
    description: 'The ending date of the course (YYYY-MM-DD).',
  })
  // @IsDateString()
  @IsOptional()
  endingDate: string;

  @IsNotEmpty()
  @IsNumber()
  minimumAge: number;

  @ApiProperty({
    example: 'a18c9bc2-4b97-4f14-9af5-4db3f43c3def',
    description: 'UUID of the related subCategory.',
  })
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  subCategoryId: string;

  @ApiProperty({
    example: 'abcdf121-fda7-489d-8f11-534fb0bee8c9',
    description: 'UUID of the institute branch.',
  })
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  instituteBranchId: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateCourseFeeDto)
  @ApiPropertyOptional({
    type: () => CreateCourseFeeDto,
    isArray: true,
    description: 'List of course fee',
  })
  fees?: CreateCourseFeeDto[];
}
