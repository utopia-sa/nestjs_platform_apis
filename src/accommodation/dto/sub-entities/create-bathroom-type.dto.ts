import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateBathroomTypeDto {
  @ApiProperty({
    example: 'Single',
    description:
      'Name of the bathroom type in English (e.g., None, Shared, Single)',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    example: 'فردي',
    description: 'Name of the bathroom type in Arabic',
  })
  @IsNotEmpty()
  @IsString()
  name_ar: string;

  @ApiProperty({
    example: 'A private bathroom for one person.',
    description: 'Description of the bathroom type in English',
  })
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty({
    example: 'حمام خاص لشخص واحد.',
    description: 'Description of the bathroom type in Arabic',
  })
  @IsNotEmpty()
  @IsString()
  description_ar: string;
}
