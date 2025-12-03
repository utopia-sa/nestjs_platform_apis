import { IsBoolean, IsDate, IsNotEmpty, IsString } from 'class-validator';

export class PasswordResetRequestDto {
  @IsString()
  @IsNotEmpty()
  userId: string;

  @IsString()
  @IsNotEmpty()
  otpCodeId: string;

  @IsBoolean()
  isVerified: boolean;
}
