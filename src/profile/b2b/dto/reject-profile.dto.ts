import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class RejectProfileDto {
  @ApiProperty({
    description: 'The reason why the profile was rejected',
    example: 'Incomplete documentation',
  })
  @IsString()
  @IsNotEmpty()
  reason: string;
}
