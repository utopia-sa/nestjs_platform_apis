// src/institute-branch/dto/upload-media.dto.ts
import { IsString, IsOptional, IsNotEmpty, IsUrl } from 'class-validator';

export class UploadVideoDto {
  //   @IsOptional()
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  nameAr?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  descriptionAr?: string;

  @IsNotEmpty()
  @IsUrl()
  mediaUrl: string;
}
