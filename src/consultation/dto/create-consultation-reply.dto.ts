import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class CreateConsultationReplyDto {
  @IsString()
  @IsOptional()
  @ApiProperty({ required: false })
  content?: string;
}
