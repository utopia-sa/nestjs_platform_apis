import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCourseSupplementFeeTypeDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'GE 15 – Standard General English',
    description: 'The name of the course.',
  })
  name: string;

  @IsString()
  @IsNotEmpty()
  nameAr: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  descriptionAr?: string;
}
