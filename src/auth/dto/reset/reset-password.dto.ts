import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { PlatformEnum } from 'src/auth/platform.enum';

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

  @ApiProperty({
    enum: PlatformEnum,
    example: PlatformEnum.B2C,
    description: 'Platform to login to',
  })
  @IsEnum(PlatformEnum)
  @IsNotEmpty()
  platform: PlatformEnum;
}
