import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class CreatePartnerApplicationReplyDto {
  @IsString()
  @IsOptional()
  @ApiProperty({ required: false })
  content?: string;
}
