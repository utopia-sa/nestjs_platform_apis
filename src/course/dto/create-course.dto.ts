import {
  IsString,
  IsOptional,
  IsBoolean,
  IsArray,
  ValidateNested,
  IsNotEmpty,
  IsUUID,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CreateCourseDuration } from './create-course-duration.dto';

export class CreateCourseDto {
  @ApiProperty({
    example: 'Premium course',
    description: 'The name of the course.',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({
    example: 'باقة مميزة',
    description: 'The Arabic name of the course.',
  })
  @IsString()
  @IsOptional()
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

  @ApiProperty({
    example: 'https://example.com/image.jpg',
    description: 'Image URL for the course.',
  })
  @IsString()
  @IsNotEmpty()
  imgUrl: string;

  @ApiProperty({ example: 99.99, description: 'Price of the course.' })
  @IsNumber()
  @IsNotEmpty()
  price: number;

  @ApiProperty({
    example: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
    description: 'UUID of the currency.',
  })
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  currencyId: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether the course is visible.',
  })
  @IsBoolean()
  @IsOptional()
  visibility?: boolean;

  @ApiProperty({
    example: 'a18c9bc2-4b97-4f14-9af5-4db3f43c3def',
    description: 'UUID of the related service.',
  })
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  serviceId: string;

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
