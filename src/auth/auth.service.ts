import {
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { ProfileService } from '../profile/profile.service';
import { ConfigService } from '../config/config.service';
import { LoginDto } from './dto/login-user.dto';
import { UserEntity } from '../user/entities/user.entity';
import { JwtPayload } from './payload/jwt.payload';
import { LoginResponseDto } from './dto/response/login-response.dto';
import { UserResponseDto } from '../user/dto/response/user-response.dto';
import { RegisterIdentifierDto } from './dto/register-identifier.dto';
import { RegisterInfoDto } from './dto/register-password.dto';
import { ErrorLocaleDto } from '../common/dto/error-locale.dto';
import { AuthErrorCode } from './errors/auth-errors.enum';
import { AuthErrorLocale } from './errors/auth-errors.locale';
import { RoleEnum } from '../user/role.enum';
import { OtpFlowService } from './services/otp-flow.service';
import { PlatformEnum } from './platform.enum';
import { getIdentifierType } from '../utils/identifier-type.util';
import { UserIdentifierTypeEnum } from '../user/user-identifier-type.enum';
import { ChangePasswordDto } from './dto/change-password.dto';

/**
 * Core authentication service.
 * Handles registration, login, JWT generation, and user validation.
 * Delegates OTP flow to OtpFlowService, password reset to PasswordResetService,
 * and admin operations to AdminInviteService.
 */
@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly profileService: ProfileService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly otpFlowService: OtpFlowService,
    private readonly dataSource: DataSource,
  ) {}

  async registerIdentifier(userIdentifier: RegisterIdentifierDto) {
    const { identifier, lang, platform } = userIdentifier;
    const identifierType = getIdentifierType(identifier);

    const isUserExist = await this.userService.getUserByIdentifierAndPlatform(
      identifier,
      platform,
    );

    if (isUserExist) {
      throw new HttpException(
        `You are already registered on ${platform} platform`,
        HttpStatus.BAD_REQUEST,
      );
    }

    const otpCode = await this.otpFlowService.generateAndSendOtp(
      identifierType,
      identifier,
      lang,
    );

    await this.otpFlowService.createRegistrationOtp(
      identifier,
      platform,
      otpCode,
    );
  }

  async registerPassword(userInfo: RegisterInfoDto) {
    const { identifier, password, platform } = userInfo;

    const verifiedOtp = await this.otpFlowService.getVerifiedRegistrationOtp(
      identifier,
      platform,
    );

    if (!verifiedOtp) {
      throw new HttpException(
        AuthErrorLocale[AuthErrorCode.UserNotExist],
        HttpStatus.BAD_REQUEST,
      );
    }

    const registerExpiration =
      verifiedOtp.expiresAt.getTime() +
      this.configService.app.registerExpandation * 60 * 1000;

    if (this.isCycleExpired(registerExpiration)) {
      throw new HttpException(
        AuthErrorLocale[AuthErrorCode.SessionExpired],
        HttpStatus.REQUEST_TIMEOUT,
      );
    }

    const encryptedPassword = await this.hashPassword(password);
    const identifierType = getIdentifierType(identifier);

    let user: UserEntity;
    const manager = this.dataSource.manager;

    const userStrategy = this.userService.getStrategy(platform);
    user = await userStrategy.createUserWithPlatform(
      { identifier, type: identifierType, password: encryptedPassword },
      manager,
    );

    await this.otpFlowService.deleteRegistrationOtp(verifiedOtp.id, manager);

    const profileStrategy = this.profileService.getStrategy(
      platform as PlatformEnum,
    );
    await profileStrategy.createProfile(
      {
        email:
          identifierType === UserIdentifierTypeEnum.Email
            ? identifier
            : undefined,
        phone:
          identifierType === UserIdentifierTypeEnum.Phone
            ? identifier
            : undefined,
      },
      user.id,
      manager,
    );

    return this.auth(user, platform);
  }

  async login(loginDto: LoginDto): Promise<LoginResponseDto> {
    const errorMessage: ErrorLocaleDto =
      AuthErrorLocale[AuthErrorCode.InvalidCredentials];
    const { identifier, password, platform } = loginDto;

    const user = await this.userService.getUserWithPasswordByIdentifier(
      identifier,
      platform,
    );

    if (!user) {
      throw new HttpException(errorMessage, HttpStatus.UNAUTHORIZED);
    }

    const isPasswordValid = await this.comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new HttpException(errorMessage, HttpStatus.UNAUTHORIZED);
    }

    return this.auth(user, platform);
  }

  auth(user: UserEntity, platform: PlatformEnum) {
    const userResponse = this.userService.toUserResponse(user, platform);
    const token = this.generateJwt(userResponse, platform);

    const result = new LoginResponseDto();
    result.message = 'Login successful';
    result.token = token;
    result.user = userResponse;

    return result;
  }

  async getMe(payload: JwtPayload) {
    const { id, platform } = payload;
    const user = await this.userService.findUserByIdWithChangeRequests(id);

    if (!user) {
      throw new UnauthorizedException('You are not authenticated');
    }

    return this.userService.toUserResponse(user, platform as PlatformEnum);
  }

  async changePassword(payload: JwtPayload, changePasswordDto: ChangePasswordDto) {
    const { id, platform } = payload;
    const { oldPassword, newPassword } = changePasswordDto;

    const user = await this.userService.getUserWithPasswordByIdentifier(
      payload.identifier,
      platform,
    );

    if (!user) {
      throw new HttpException(
        AuthErrorLocale[AuthErrorCode.UserNotExist],
        HttpStatus.BAD_REQUEST,
      );
    }

    const isPasswordValid = await this.comparePassword(oldPassword, user.password);
    if (!isPasswordValid) {
      throw new HttpException(
        AuthErrorLocale[AuthErrorCode.PasswordNotMatch],
        HttpStatus.BAD_REQUEST,
      );
    }

    const newHashedPassword = await this.hashPassword(newPassword);
    
    // We update the password using userService or repository directly.
    // UserService should have an update method or we can save it.
    // Let's use dataSource manager to save it or update it.
    await this.dataSource.manager.update(UserEntity, id, { password: newHashedPassword });

    return { message: 'Password changed successfully' };
  }

  async validateUser(
    emailOrPhone: string,
    password: string,
    platform: PlatformEnum,
  ): Promise<UserEntity> {
    const user = await this.userService.getUserWithPasswordByIdentifier(
      emailOrPhone,
      platform,
    );
    if (!user) {
      throw new HttpException(
        AuthErrorLocale[AuthErrorCode.UserNotExist],
        HttpStatus.BAD_REQUEST,
      );
    }
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) {
      throw new HttpException(
        AuthErrorLocale[AuthErrorCode.PasswordNotMatch],
        HttpStatus.BAD_REQUEST,
      );
    }
    return user;
  }

  // ── Utility methods ─────────────────────────────────────────

  generateJwt(user: UserResponseDto, platform: PlatformEnum): string {
    const payload: JwtPayload = {
      id: user.id,
      identifier: user.identifier,
      email: user.email,
      phone: user.phone,
      role: user.role, // This is already a RoleEnum
      name: user.name,
      platform: platform,
      b2bProfileStatus: user.b2bProfileStatus,
    };
    return this.jwtService.sign(payload);
  }

  async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
  }

  async comparePassword(
    plain: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return bcrypt.compare(plain, hashedPassword);
  }

  isCycleExpired(expirationDate: number): boolean {
    return Date.now() >= expirationDate;
  }
}
