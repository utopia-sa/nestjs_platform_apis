import {
  IsArray,
  IsBoolean,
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
  @IsOptional()
  @ApiProperty({
    example: 'Tech University',
    description: 'Name of the institute',
  })
  nameAr?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'Tech University brief',
    description: 'brief of the institute',
  })
  brief?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'Tech University brief',
    description: 'brief of the institute',
  })
  briefAr?: string;

  @IsUrl()
  @IsOptional()
  @ApiProperty({
    example: 'https://www.techuniversity.edu',
    description: 'Website URL of the institute',
  })
  website?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  @ApiProperty({
    example: ['branch1@gmail.com', 'branch2@gmail.com'],
    description: 'Branch email addresses',
    isArray: true,
  })
  emails?: string[];

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: '+1234567890',
    description: 'Phone Number of the institute owner',
  })
  phone?: string;

  @IsBoolean()
  @IsOptional()
  visibility?: boolean = true;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({
    example: 'New York',
    description: 'City where the institute is located',
  })
  cityId: string;
}
