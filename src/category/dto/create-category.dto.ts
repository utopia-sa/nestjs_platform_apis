import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Tech University',
    description: 'Name of the institute',
  })
  name: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'A leading tech institute',
    description: 'Description of the category',
  })
  description?: string;
}
