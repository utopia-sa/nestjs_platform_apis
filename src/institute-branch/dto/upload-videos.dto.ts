// src/institute-branch/dto/upload-media.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsNotEmpty, IsUrl } from 'class-validator';

export class UploadVideoDto {
  //   @IsOptional()
  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  name: string;

  @IsOptional()
  @IsString()
  @ApiProperty()
  nameAr?: string;

  @IsOptional()
  @IsString()
  @ApiProperty()
  description?: string;

  @IsOptional()
  @IsString()
  @ApiProperty()
  descriptionAr?: string;

  @IsNotEmpty()
  @IsUrl()
  @ApiProperty()
  videoUrl: string;
}
