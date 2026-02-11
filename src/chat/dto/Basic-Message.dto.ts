import { ApiParam, ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class BasicMessageDto {
  @IsNotEmpty()
  @IsString()
  // @ApiParam()
  @ApiProperty()
  user_query: string;
}
