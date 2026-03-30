import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UserService } from '../../user/user.service';
import { OtpService } from '../../otp/otp.service';
import { MailService } from '../../mail/mail.service';
import { SmsService } from '../../sms/sms.service';
import { ConfigService } from '../../config/config.service';
import { UserIdentifierTypeEnum } from '../../user/user-identifier-type.enum';
import { ResetIdentifierDto } from '../dto/reset/reset-identifier.dto';
import { ResetPasswordDto } from '../dto/reset/reset-password.dto';
import { MailProviderTypeEnum } from '../../mail/providers/mail-providors.enum';
import { SmsProvidersEnum } from '../../sms/providers/sms-providors.enum';
import { ErrorLocaleDto } from '../../common/dto/error-locale.dto';
import { AuthErrorCode } from '../errors/auth-errors.enum';
import { AuthErrorLocale } from '../errors/auth-errors.locale';
import { OtpPurposeEnum } from '../../otp/otp-purpose.enum';
import { OtpFlowService } from './otp-flow.service';

/**
 * Handles the password reset flow:
 * initiating a reset request (sending OTP) and
 * completing the reset (validating OTP + updating password).
 */
@Injectable()
export class PasswordResetService {
  constructor(
    private readonly userService: UserService,
    private readonly otpService: OtpService,
    private readonly mailService: MailService,
    private readonly smsService: SmsService,
    private readonly configService: ConfigService,
    private readonly otpFlowService: OtpFlowService,
  ) {}

  async resetIdentifier(resetIdentifierDto: ResetIdentifierDto) {
    const { identifier, platform, lang } = resetIdentifierDto;
    const user = await this.userService.getUserByIdentifierAndPlatform(
      identifier,
      platform,
    );

    if (user) {
      // const otpCode = this.otpService.generateOtp();

      // if (user.type === UserIdentifierTypeEnum.Email) {
      //   await this.mailService.sendMail(
      //     { to: identifier, subject: 'Reset Password OTP', text: otpCode },
      //     MailProviderTypeEnum.GMAIL,
      //   );
      // }

      // if (user.type === UserIdentifierTypeEnum.Phone) {
      //   await this.smsService.send(
      //     { to: [user.identifier], text: otpCode },
      //     SmsProvidersEnum.MSEGAT,
      //   );
      // }
      const otpCode = await this.otpFlowService.generateAndSendOtp(
        user.type,
        identifier,
        lang,
      );

      await this.otpService.createOtpRecordForUser(
        user,
        otpCode,
        OtpPurposeEnum.PASSWORD_RESET,
      );
    }

    //   const otpCode = await this.otpFlowService.generateAndSendOtp(
    //   identifierType,
    //   identifier,
    //   lang,
    // );

    return { message: `OTP SENT TO ${identifier}` };
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const errorMessage: ErrorLocaleDto =
      AuthErrorLocale[AuthErrorCode.ResetRequestInvalid];

    const { identifier, password, platform } = resetPasswordDto;
    const user = await this.userService.getUserByIdentifierAndPlatform(
      identifier,
      platform,
    );

    if (!user) {
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }

    if (!user.otps || user.otps.length === 0) {
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }

    user.otps.sort((a, b) => b.createdDate.getTime() - a.createdDate.getTime());

    const otp = user.otps[0];

    if (otp.purpose !== OtpPurposeEnum.PASSWORD_RESET || !otp.isVerified) {
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }

    const resetExpiration =
      otp.expiresAt.getTime() +
      this.configService.app.resetExpandation * 60 * 1000;

    if (this.isCycleExpired(resetExpiration)) {
      throw new HttpException(
        AuthErrorLocale[AuthErrorCode.ResetRequestExpired],
        HttpStatus.BAD_REQUEST,
      );
    }

    const hashedPassword = await this.hashPassword(password);

    await this.userService.updateUserPassword(user.id, hashedPassword);
  }

  // ── Private helpers ─────────────────────────────────────────

  private isCycleExpired(expirationDate: number): boolean {
    return Date.now() >= expirationDate;
  }

  private async hashPassword(password: string): Promise<string> {
    const bcrypt = await import('bcrypt');
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
  }
}
