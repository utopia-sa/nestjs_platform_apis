import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

import { UserService } from '../user/user.service';
import { LoginDto } from './dto/login-user.dto';
import { UserEntity } from '../user/user.entity';
import { JwtPayload } from './payload/jwt.payload';
import { LoginResponseDto } from './dto/response/login-response.dto';
import { UserResponseDto } from '../user/dto/response/user-response.dto';
import { RegisterIdentifierDto } from './dto/register-identifier.dto';
import { RegisterInfoDto } from './dto/register-password.dto';
import { PendingUserDto } from '../user/dto/create-pending-user.dto';
import { OtpService } from '../otp/otp.service';
import { MailService } from '../mail/mail.service';
import { UserIdentifierTypeEnum } from '../user/user-identifier-type.enum';
import { MailProviderTypeEnum } from '../mail/providers/mail-providors.enum';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { PendingUserEntity } from '../user/pending-user.entity';
import { ProfileService } from '../profile/profile.service';
import { ResetIdentifierDto } from './dto/reset/reset-identifier.dto';
import { OtpPurposeEnum } from '../otp/otp-purpose.enum';
import { ResetPasswordDto } from './dto/reset/reset-password.dto';
import { ConfigService } from '../config/config.service';
import { SmsService } from 'src/sms/sms.service';
import { SmsProvidersEnum } from 'src/sms/providers/sms-providors.enum';
import { ErrorLocaleDto } from 'src/utils/dto/error_locale.dto';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private profileService: ProfileService,
    private jwtService: JwtService,
    private otpService: OtpService,
    private mailService: MailService,
    private smsService: SmsService,

    private configService: ConfigService,
  ) {}

  async registerIdentifier(userIdentifier: RegisterIdentifierDto) {
    const { identifier, type } = userIdentifier;

    const isUserExist = await this.userService.findByEmailOrPhone(
      identifier,
      identifier,
    );
    const errorResp: ErrorLocaleDto = {
      error: 'Account already exists with the provided credentials',
      error_ar: 'هذا الحساب موجود بالفعل',
    };
    if (isUserExist) {
      throw new HttpException(errorResp, HttpStatus.BAD_REQUEST);
    }

    const pendingUser = await this.userService.findPendingUser(identifier);
    // console.log('EXIST', pendingUser);

    let pendingUserRecord: PendingUserEntity;
    if (pendingUser) {
      // await this.userService.expandExpiration(pendingUser);
      pendingUserRecord = pendingUser;
    } else {
      const pendingUserDto: PendingUserDto = userIdentifier as PendingUserDto;

      pendingUserRecord =
        await this.userService.createPendingUser(pendingUserDto);
      // pendingUserRecord = pendingUser;
    }

    const otpCode = this.otpService.generateOtp();
    // console.log(type);
    if (type === UserIdentifierTypeEnum.Email) {
      // console.log(`i will send the mail`);
      await this.mailService.sendMail(
        {
          to: identifier,
          subject: 'Otp Verification',
          text: otpCode,
        },
        MailProviderTypeEnum.GMAIL,
      );
      // console.log(`mail suppose to be sent`);
    } else if (type === UserIdentifierTypeEnum.Phone) {
      // console.log(`Suppose to have sms otp provider`);
      await this.smsService.send(
        { to: [identifier], text: otpCode },
        SmsProvidersEnum.MSEGAT,
      );
    }

    await this.otpService.createOtpRecordForPendingUsers(
      pendingUserRecord,
      otpCode,
      OtpPurposeEnum.ACCOUNT_REGISTRATION,
    );
  }

  async verifyRegisterOtp(verifyOtp: VerifyOtpDto) {
    const errorMessage: ErrorLocaleDto = {
      error: `INVALID CREDENTIAL`,
      error_ar: 'بيانات تسجيل الدخول غير صالحة',
    };

    const pendingUser = await this.userService.findPendingUserWithOtps(
      verifyOtp.identifier,
    );
    console.log(pendingUser);

    if (!pendingUser) {
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }

    if (pendingUser?.otps) {
      pendingUser.otps.sort(
        (a, b) => b.createdDate.getTime() - a.createdDate.getTime(),
      );
    }

    const otp = pendingUser.otps[0];

    const isValid = await this.otpService.verifyOtp(verifyOtp.otpCode, otp);
    const otpValidationError: ErrorLocaleDto = {
      error: 'INVALID OTP',
      error_ar: 'الرمز غير صالح',
    };
    if (!isValid) {
      throw new HttpException(otpValidationError, HttpStatus.BAD_REQUEST);
    }
  }

  async verifyResetOtp(verifyOtp: VerifyOtpDto) {
    const errorMessage: ErrorLocaleDto = {
      error: `INVALID REQUEST`,
      error_ar: 'طلب غير صالح',
    };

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

    // await this.otpService.makeOtpVerified(otp);
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const errorMessage: ErrorLocaleDto = {
      error: `INVALID REQUEST`,
      error_ar: 'طلب غير صالح',
    };

    const { identifier, password } = resetPasswordDto;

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

    if (!otp.isVerified) {
      const errorMessage: ErrorLocaleDto = {
        error: 'Reset Request Invalid',
        error_ar: 'طلب غير صالح',
      };
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }

    const resetExpiration =
      otp.expiresAt.getTime() +
      this.configService.app.resetExpandation * 60 * 1000;

    // const isExpired = new Date() > resetExpiration;

    const isCycleExpired = this.isCycleExpired(resetExpiration);

    if (isCycleExpired) {
      const errorMessage: ErrorLocaleDto = {
        error: 'Reset password request has expired',
        error_ar: 'طلب تغير كلمه المرور منتهي الصلاحيه',
      };
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }

    const hashedPassword = await this.hashPassword(password);

    if (!hashedPassword) {
      const errorMessage: ErrorLocaleDto = {
        error: 'Hashing has an error',
        error_ar: `التشفير غير صالح`,
      };
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }

    await this.userService.updateUserPassword(user.id, hashedPassword);
  }

  ensureContactProvided(email?: string, phone?: string): void {
    if (!email && !phone) {
      throw new Error('Either phone or email must be provided.');
    }
  }

  async registerPassword(userInfo: RegisterInfoDto) {
    const { name, email, phone, password } = userInfo;
    if (!email && !phone) {
      const errorMessage: ErrorLocaleDto = {
        error: 'Either phone or email must be provided.',
        error_ar: 'لابد من توافر رقم الهاتف و البريد الإلكتروني',
      };
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }
    const pendingUser = await this.userService.findPendingUserByEmailOrPhone(
      email,
      phone,
    );

    if (!pendingUser) {
      const errorMessage: ErrorLocaleDto = {
        error: `User  Not Exist`,
        error_ar: `الحساب غير موجود`,
      };
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }

    if (pendingUser.deletedDate) {
      const errorMessage: ErrorLocaleDto = {
        error: `supposed that user is already exist so plz login or contact the support`,
        error_ar:
          'من المفترض أن المستخدم موجود بالفعل. يرجى تسجيل الدخول أو التواصل مع الدعم.',
      };
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }

    if (pendingUser?.otps) {
      pendingUser.otps.sort(
        (a, b) => b.createdDate.getTime() - a.createdDate.getTime(),
      );
    }
    const otpExpiration = pendingUser?.otps[0].expiresAt.getTime();

    // console.log(otpExpiration);

    const registerExpiration =
      otpExpiration + this.configService.app.registerExpandation * 60 * 1000;
    console.log(registerExpiration);
    console.log(Date.now());

    const isCycleExpired = this.isCycleExpired(registerExpiration);

    if (isCycleExpired) {
      const errorMessage: ErrorLocaleDto = {
        error: 'Session Expired',
        error_ar: 'انتهت صلاحية الجلسة',
      };
      throw new HttpException(errorMessage, HttpStatus.REQUEST_TIMEOUT);
    }

    const encryptedPassword = await this.hashPassword(password);

    if (!encryptedPassword) {
      const errorMessage: ErrorLocaleDto = {
        error: 'Hashing Error Accrued',
        error_ar: 'خطأ في عملية التشفير',
      };
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }

    const user = await this.userService.createActiveUser({
      identifier: pendingUser.identifier,
      type: pendingUser.type,
      password: encryptedPassword,
    });

    await this.userService.removePendingUser(pendingUser);

    const profileUser = await this.profileService.createProfile(
      {
        name: name,
        email: email,
        phone: phone,
      },
      user.id,
    );
    return profileUser;
  }

  isCycleExpired(expirationDate: number) {
    if (Date.now() < expirationDate) {
      return false;
    }
    return true;
  }

  async login(loginDto: LoginDto) {
    // this.profileService.getProfile()
    const errorMessage: ErrorLocaleDto = {
      error: 'Invalid credentials',
      error_ar: `بيانات غير صحيحه`,
    };
    const { identifier, password } = loginDto;

    const userProfile =
      await this.profileService.getProfileWithUserCredInfo(identifier);

    if (!userProfile) {
      throw new HttpException(errorMessage, HttpStatus.UNAUTHORIZED);
    }
    console.log(userProfile);

    const user = userProfile?.user;

    // console.log(user);
    console.log(user);
    if (!user) {
      throw new HttpException(errorMessage, HttpStatus.UNAUTHORIZED);
      // return { message: 'Login successful', token: 'fake-jwt-token' }; // Placeholder response
    }
    // console.log(user);
    console.log(user.password);

    const isPasswordValid = await this.comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new HttpException(errorMessage, HttpStatus.UNAUTHORIZED);
    }

    const userResponse = this.profileService.toUserResponse(userProfile);
    const token = this.generateJwt(userResponse);

    const result = new LoginResponseDto();
    result.message = 'Login successful';
    result.token = token;
    result.user = userResponse;

    return result;
  }

  async resetIdentifier(resetIdentifierDto: ResetIdentifierDto) {
    const { identifier } = resetIdentifierDto;
    const user = await this.userService.findUserByIdentifier(identifier);

    if (user) {
      const otpCode = this.otpService.generateOtp();

      if (user.type === UserIdentifierTypeEnum.Email) {
        await this.mailService.sendMail(
          { to: identifier, subject: 'Reset Password OTP', text: otpCode },
          MailProviderTypeEnum.GMAIL,
        );
      }

      if (user.type === UserIdentifierTypeEnum.Phone) {
        await this.smsService.send(
          { to: [user.identifier], text: otpCode },
          SmsProvidersEnum.MSEGAT,
        );
      }

      await this.otpService.createOtpRecordForUser(
        user,
        otpCode,
        OtpPurposeEnum.PASSWORD_RESET,
      );
    }

    return { message: `OTP SENT TO ${identifier}` };
  }

  async hashPassword(password: string): Promise<string | undefined> {
    if (password) {
      const salt = await bcrypt.genSalt(10);
      return await bcrypt.hash(password, salt);
    }
  }

  async comparePassword(plain: string, hashedPassword: string) {
    // // console.log(hashedPassword.)
    return await bcrypt.compare(plain, hashedPassword);
    // return true;
  }

  generateJwt(user: UserResponseDto) {
    const payload: JwtPayload = {
      id: user.id,
      email: user.email,
      phone: user.phone,
      role: user.role,
      name: user.name,
    };
    // // console.log('payload', payload);
    const token = this.jwtService.sign(payload);
    return token;
  }

  async validateUser(
    emailOrPhone: string,
    password: string,
  ): Promise<UserEntity> {
    const user: UserEntity | null =
      await this.userService.getUserWithPasswordByIdentifier(emailOrPhone);
    if (!user) {
      throw new BadRequestException('User not found');
    }
    const isMatch: boolean = bcrypt.compareSync(password, user.password);
    if (!isMatch) {
      throw new BadRequestException('Password does not match');
    }
    return user;
  }
}
