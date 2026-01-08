import { Type } from 'class-transformer';
import { IsArray, ValidateNested } from 'class-validator';
import { UploadVideoDto } from './upload-video.dto';

export class UploadVideoArrayDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UploadVideoDto)
  items: UploadVideoDto[];
}
