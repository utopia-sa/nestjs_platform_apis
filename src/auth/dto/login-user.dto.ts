import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length } from 'class-validator';

export class LoginDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'john_doe@example.com',
    description: 'username of the user',
  })
  emailOrPhone: string;

  @IsString()
  @IsNotEmpty()
  @Length(6, 20)
  @ApiProperty({
    example: 'strongPassword123',
    description: 'Password (6-20 characters)',
  })
  password: string;
}
