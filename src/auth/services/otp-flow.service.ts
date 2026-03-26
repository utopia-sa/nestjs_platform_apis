import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { EntityManager } from 'typeorm';
import { UserService } from '../../user/user.service';
import { OtpService } from '../../otp/otp.service';
import { MailService } from '../../mail/mail.service';
import { SmsService } from '../../sms/sms.service';
import { ConfigService } from '../../config/config.service';
import { UserIdentifierTypeEnum } from '../../user/user-identifier-type.enum';
import { VerifyOtpDto } from '../dto/verify-otp.dto';
import { MailProviderTypeEnum } from '../../mail/providers/mail-providors.enum';
import { SmsProvidersEnum } from '../../sms/providers/sms-providors.enum';
import { ErrorLocaleDto } from '../../common/dto/error-locale.dto';
import { AuthErrorCode } from '../errors/auth-errors.enum';
import { AuthErrorLocale } from '../errors/auth-errors.locale';
import { OtpPurposeEnum } from '../../otp/otp-purpose.enum';
import { platformLanguageEnum } from '../../utils/lang.enum';
import { PlatformEnum } from '../platform.enum';

/**
 * Handles all OTP-related flows:
 * generating OTPs, sending via email/SMS, and verifying OTPs
 * for both registration and password reset.
 */
@Injectable()
export class OtpFlowService {
  constructor(
    private readonly userService: UserService,
    private readonly otpService: OtpService,
    private readonly mailService: MailService,
    private readonly smsService: SmsService,
    private readonly configService: ConfigService,
  ) {}

  async generateAndSendOtp(
    type: UserIdentifierTypeEnum,
    identifier: string,
    lang: platformLanguageEnum,
  ): Promise<string> {
    const otpCode = this.otpService.generateOtp();

    if (type === UserIdentifierTypeEnum.Email) {
      await this.mailService.sendOtpMail(
        identifier,
        otpCode,
        this.configService.app.registerExpandation,
        MailProviderTypeEnum.GMAIL,
        lang,
      );
    } else if (type === UserIdentifierTypeEnum.Phone) {
      await this.smsService.send(
        { to: [identifier], text: otpCode },
        SmsProvidersEnum.MSEGAT,
      );
    }

    return otpCode;
  }

  async createRegistrationOtp(
    identifier: string,
    platform: PlatformEnum,
    otpCode: string,
  ): Promise<void> {
    await this.otpService.createRegistrationOtp(
      identifier,
      platform,
      otpCode,
      OtpPurposeEnum.ACCOUNT_REGISTRATION,
    );
  }

  async verifyOtp(verifyOtp: VerifyOtpDto): Promise<void> {
    const errorMessage: ErrorLocaleDto =
      AuthErrorLocale[AuthErrorCode.InvalidCredentials];

    const otp = await this.otpService.findLatestOtp(
      verifyOtp.identifier,
      verifyOtp.purpose,
    );

    if (!otp) {
      console.log(otp);
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }

    const isValid = await this.otpService.verifyOtp(verifyOtp.otpCode, otp);

    console.log(isValid);

    if (!isValid) {
      throw new HttpException(
        AuthErrorLocale[AuthErrorCode.InvalidOtp],
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async getVerifiedRegistrationOtp(identifier: string, platform: PlatformEnum) {
    return await this.otpService.findVerifiedRegistrationOtp(
      identifier,
      platform,
    );
  }

  async deleteRegistrationOtp(
    id: string,
    manager?: EntityManager,
  ): Promise<void> {
    await this.otpService.softDeleteOtp(id, manager);
  }

  async verifyResetOtp(verifyOtp: VerifyOtpDto): Promise<void> {
    const errorMessage: ErrorLocaleDto =
      AuthErrorLocale[AuthErrorCode.ResetRequestInvalid];

    const { identifier } = verifyOtp;
    const user = await this.userService.findUserWithOtps(identifier);

    if (!user) {
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }

    if (user?.otps) {
      user.otps.sort(
        (a, b) => b.createdDate.getTime() - a.createdDate.getTime(),
      );
    }

    const otp = user.otps[0];

    if (!otp) {
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }

    const isValid = await this.otpService.verifyOtp(verifyOtp.otpCode, otp);

    if (!isValid) {
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }
  }
}
