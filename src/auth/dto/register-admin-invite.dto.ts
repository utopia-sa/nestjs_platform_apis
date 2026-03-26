import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty } from 'class-validator';
import { IsEmailOrPhone } from '../../utils/decorator/email-or-phone.decorator';
import { PlatformEnum } from '../platform.enum';

export class RegisterAdminIdentifierDto {
  @ApiProperty({
    example: 'john@example.com or +2011547373789',
    description: 'Valid email address or phone number',
  })
  @IsEmailOrPhone()
  @IsNotEmpty()
  identifier: string;

  @ApiProperty({
    enum: PlatformEnum,
    description: 'Platform to grant admin access to',
  })
  @IsEnum(PlatformEnum)
  @IsNotEmpty()
  platform: PlatformEnum;
}
