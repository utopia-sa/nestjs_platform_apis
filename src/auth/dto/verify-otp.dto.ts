import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { IsEmailOrPhone } from '../../utils/decorator/email-or-phone.decorator';
import { OtpPurposeEnum } from 'src/otp/otp-purpose.enum';

export class VerifyOtpDto {
  @ApiProperty({
    example: 'john@example.com or +2011547373789',
    description: 'Valid email address or phone number',
  })
  @IsEmailOrPhone()
  @IsNotEmpty()
  identifier: string;

  @ApiProperty({
    example: '1234',
    description: 'otp Code as number',
  })
  @IsNotEmpty()
  @IsString()
  otpCode: string;

  @ApiProperty({
    enum: OtpPurposeEnum,
    enumName: 'OtpPurposeEnum',
    description: 'otp Purpose as enum',
    example: OtpPurposeEnum.ACCOUNT_REGISTRATION,
  })
  @IsEnum(OtpPurposeEnum)
  @IsNotEmpty()
  purpose: OtpPurposeEnum;
}
