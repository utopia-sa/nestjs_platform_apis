import { ApiProperty, PartialType } from '@nestjs/swagger';
import { UploadVideoDto } from './upload-video.dto';

export class EditVideoDto extends PartialType(UploadVideoDto) {
  @ApiProperty()
  id: string; // ID of the video to edit
}
