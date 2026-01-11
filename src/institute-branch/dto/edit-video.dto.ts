import { ApiProperty, PartialType } from '@nestjs/swagger';
import { UploadVideoDto } from './upload-video.dto';
import { IsUUID } from 'class-validator';

export class EditVideoDto extends PartialType(UploadVideoDto) {
  @IsUUID()
  // @IsOptional()
  @ApiProperty({
    example: '529693fb-2d5f-456c-b47c-7499af72812b',
    description: 'video uuid',
  })
  id: string;
}
