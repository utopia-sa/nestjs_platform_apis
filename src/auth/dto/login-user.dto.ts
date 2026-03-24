import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsEnum, IsString, Length } from 'class-validator';
import { PlatformEnum } from '../platform.enum';

export class LoginDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'john_doe@example.com',
    description: 'username of the user',
  })
  identifier: string;

  @IsString()
  @IsNotEmpty()
  @Length(6, 20)
  @ApiProperty({
    example: 'strongPassword123',
    description: 'Password (6-20 characters)',
  })
  password: string;

  @ApiProperty({
    enum: PlatformEnum,
    example: PlatformEnum.B2C,
    description: 'Platform to login to',
  })
  @IsEnum(PlatformEnum)
  @IsNotEmpty()
  platform: PlatformEnum;
}
