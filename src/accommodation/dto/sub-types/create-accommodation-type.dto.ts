import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class AccommodationTypeDto {
  @ApiProperty({
    example: 'HomeStay',
    description: 'Type of accommodation (e.g., None, HomeStay, Residence)',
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
