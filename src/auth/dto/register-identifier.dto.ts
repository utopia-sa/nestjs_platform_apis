import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional } from 'class-validator';
import { IsEmailOrPhone } from '../../utils/decorator/email-or-phone.decorator';
import { UserIdentifierTypeEnum } from '../../user/user-identifier-type.enum';
import { RoleEnum } from '../../user/role.enum';
import { platformLanguageEnum } from '../../utils/lang.enum';
import { PlatformEnum } from '../platform.enum';

export class RegisterIdentifierDto {
  @ApiProperty({
    example: 'john@example.com or +2011547373789',
    description: 'Valid email address or phone number',
  })
  @IsEmailOrPhone()
  @IsNotEmpty()
  identifier: string;

  @ApiProperty({
    enum: UserIdentifierTypeEnum,
    example: UserIdentifierTypeEnum.Email,
    description: 'Type of the identifier, either email or phone',
  })
  @IsNotEmpty()
  type: UserIdentifierTypeEnum;

  @ApiProperty({ enum: platformLanguageEnum })
  @IsEnum(platformLanguageEnum, {
    message: 'platform lang must be sent',
  })
  @IsNotEmpty()
  lang: platformLanguageEnum;

  @ApiProperty({
    enum: RoleEnum,
    example: RoleEnum.USER,
    description: 'Type of User',
  })
  @IsOptional()
  role?: RoleEnum = RoleEnum.USER;

  @ApiProperty({
    enum: PlatformEnum,
    example: PlatformEnum.B2C,
    description: 'Platform to register for',
  })
  @IsEnum(PlatformEnum)
  @IsNotEmpty()
  platform: PlatformEnum;
}
