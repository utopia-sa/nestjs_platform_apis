import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateOneTimeFeeTypeDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Registration Fee',
    description: 'The Type Name In English',
  })
  name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'رسوم التسجيل',
    description: 'The Type Name In Arabic',
  })
  nameAr: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    example: '',
    description: 'The Type Description In English',
  })
  description?: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    example: '',
    description: 'The Type Description In Arabic',
  })
  descriptionAr?: string;
}
