import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  IsUUID,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CreateInstituteBranchDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Tech University',
    description: 'Name of the institute',
  })
  name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Tech University',
    description: 'Name of the institute',
  })
  nameAr: string;

  @IsUrl()
  @IsOptional()
  @ApiProperty({
    example: 'https://www.techuniversity.edu',
    description: 'Website URL of the institute',
  })
  website?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'ec@gmail.com',
    description: 'branch email',
  })
  email?: string;

  @IsArray()
  @IsOptional()
  @ApiProperty({
    example: '+1234567890',
    description: 'Phone Number of the institute owner',
  })
  phones?: string[];

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({
    example: 'New York',
    description: 'City where the institute is located',
  })
  cityId: string;
}
