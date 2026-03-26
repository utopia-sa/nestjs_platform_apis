import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsEnum,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';
import { IsEmailOrPhone } from '../../utils/decorator/email-or-phone.decorator';
import { PlatformEnum } from '../platform.enum';

export class RegisterInfoDto {
  // @ApiProperty({
  //   example: 'john Wenger',
  //   description: 'User Name',
  // })
  // @IsString()
  // @IsNotEmpty()
  // name: string;

  // @ApiProperty({
  //   example: 'john@example.com',
  //   description: 'Valid email address',
  // })
  // // @IsEmailOrPhone()
  // @IsOptional()
  // email?: string;

  // @ApiProperty({
  //   example: '+2011547373789',
  //   description: 'Valid phone number',
  // })
  // @IsEmailOrPhone()
  // @IsNotEmpty()
  // phone: string;

  @ApiProperty({
    example: 'john@example.com or +2011547373789',
    description: 'Valid email address or phone number',
  })
  @IsEmailOrPhone()
  @IsNotEmpty()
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
    example: PlatformEnum.B2B,
    description: 'Platform to register for',
  })
  @IsEnum(PlatformEnum)
  @IsNotEmpty()
  platform: PlatformEnum;
}
