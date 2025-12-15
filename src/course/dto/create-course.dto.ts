import {
  IsString,
  IsOptional,
  IsBoolean,
  IsArray,
  ValidateNested,
  IsNotEmpty,
  IsUUID,
  Matches,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CreateCourseDuration } from './create-course-duration.dto';

export class CreateCourseDto {
  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => value?.trim())
  @Matches(/^[\w\s-]+$/, {
    message:
      'Category name can only contain letters, numbers, spaces, dashes, and underscores.',
  })
  @ApiProperty({
    example: 'GE 15 – Standard General English',
    description: 'The name of the course.',
  })
  name: string;

  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => value?.trim())
  @Matches(/^[\w\s-]+$/, {
    message:
      'Category name can only contain letters, numbers, spaces, dashes, and underscores.',
  })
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

  // @ApiProperty({
  //   example: 'https://example.com/image.jpg',
  //   description: 'Image URL for the course.',
  // })
  // @IsString()
  // @IsNotEmpty()
  // imgUrl: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether the course is visible.',
  })
  @IsBoolean()
  @IsOptional()
  visibility?: boolean = true;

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

  @ApiProperty({
    type: [CreateCourseDuration],
    description: 'List of course durations.',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateCourseDuration)
  courseDurations: CreateCourseDuration[];
}
