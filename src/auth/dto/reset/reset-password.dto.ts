import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class ResetPasswordDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'john_doe@example.com',
    description: 'username of the user',
  })
  identifier: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'P@ssword123',
    description: 'new password',
  })
  password: string;
}
