import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { PlatformEnum } from 'src/auth/platform.enum';

export class ResetIdentifierDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'john_doe@example.com',
    description: 'username of the user',
  })
  identifier: string;

  @ApiProperty({
    enum: PlatformEnum,
    example: PlatformEnum.B2C,
    description: 'Platform to login to',
  })
  @IsEnum(PlatformEnum)
  @IsNotEmpty()
  platform: PlatformEnum;
}
