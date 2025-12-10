import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateDietTypeDto {
  @ApiProperty({
    example: 'Half Board',
    description:
      'Type of accommodation Diet (e.g., None, Breakfast Only, Half Board)',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'المنزل',
    description: 'Accommodation type name in Arabic',
  })
  @IsString()
  @IsNotEmpty()
  name_ar: string;

  @ApiProperty({
    example: 'A family-based stay option',
    description: 'Description of the accommodation type',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({
    example: 'خيار إقامة قائم على الأسرة',
    description: 'Description in Arabic',
  })
  @IsString()
  @IsNotEmpty()
  description_ar: string;
}
