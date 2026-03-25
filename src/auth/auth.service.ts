import {
  ForbiddenException,
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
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
import { PendingUserDto } from '../user/dto/create-pending-user.dto';
import { ErrorLocaleDto } from '../common/dto/error-locale.dto';
import { AuthErrorCode } from './errors/auth-errors.enum';
import { AuthErrorLocale } from './errors/auth-errors.locale';
import { RoleEnum } from '../user/role.enum';
import { OtpPurposeEnum } from '../otp/otp-purpose.enum';
import { PendingUserEntity } from '../user/entities/pending-user.entity';
import { OtpFlowService } from './services/otp-flow.service';
import { PlatformEnum } from './platform.enum';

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
  ) {}

  async registerIdentifier(
    userIdentifier: RegisterIdentifierDto,
    user: JwtPayload,
  ) {
    const { identifier, type, lang } = userIdentifier;
    const requesterRole = user ? user.role : undefined;

    if (requesterRole && requesterRole !== RoleEnum.ADMIN) {
      throw new ForbiddenException('Only admin role is allowed.');
    }

    if (!requesterRole) {
      userIdentifier.role = RoleEnum.USER;
    }

    const isUserExist =
      await this.userService.getUserWithPlatformsByIdentifier(identifier);

    if (isUserExist) {
      const platforms = isUserExist.platforms || [];
      const hasPlatform = platforms.some(
        (p) => p.name === userIdentifier.platform,
      );

      if (hasPlatform) {
        throw new HttpException(
          AuthErrorLocale[AuthErrorCode.AccountExists],
          HttpStatus.BAD_REQUEST,
        );
      }
      // If user exists but NOT for this platform, they can proceed to enable it.
    }

    const pendingUser = await this.userService.findPendingUser(identifier);

    let pendingUserRecord: PendingUserEntity;
    if (pendingUser) {
      pendingUserRecord = pendingUser;
    } else {
      const pendingUserDto: PendingUserDto = userIdentifier as PendingUserDto;
      pendingUserRecord =
        await this.userService.createPendingUser(pendingUserDto);
    }

    const otpCode = await this.otpFlowService.generateAndSendOtp(
      type,
      pendingUserRecord,
      lang,
    );

    await this.otpFlowService.createOtpForPendingUser(
      pendingUserRecord,
      otpCode,
      OtpPurposeEnum.ACCOUNT_REGISTRATION,
    );
  }

  async registerPassword(userInfo: RegisterInfoDto) {
    const { name, email, phone, password } = userInfo;

    if (!email && !phone) {
      throw new HttpException(
        AuthErrorLocale[AuthErrorCode.MissingContact],
        HttpStatus.BAD_REQUEST,
      );
    }

    const pendingUser = await this.userService.findPendingUserByEmailOrPhone(
      email,
      phone,
    );

    if (!pendingUser) {
      throw new HttpException(
        AuthErrorLocale[AuthErrorCode.UserNotExist],
        HttpStatus.BAD_REQUEST,
      );
    }

    if (pendingUser.deletedDate) {
      throw new HttpException(
        AuthErrorLocale[AuthErrorCode.DeletedUser],
        HttpStatus.BAD_REQUEST,
      );
    }

    if (pendingUser?.otps) {
      pendingUser.otps.sort(
        (a, b) => b.createdDate.getTime() - a.createdDate.getTime(),
      );
    }

    const otpExpiration = pendingUser?.otps[0].expiresAt.getTime();
    const registerExpiration =
      otpExpiration + this.configService.app.registerExpandation * 60 * 1000;

    if (this.isCycleExpired(registerExpiration)) {
      throw new HttpException(
        AuthErrorLocale[AuthErrorCode.SessionExpired],
        HttpStatus.REQUEST_TIMEOUT,
      );
    }

    const encryptedPassword = await this.hashPassword(password);

    const user = await this.userService.createActiveUser(
      {
        identifier: pendingUser.identifier,
        type: pendingUser.type,
        password: encryptedPassword,
      },
      pendingUser.role,
      [userInfo.platform],
    );

    await this.userService.removePendingUser(pendingUser);

    return this.profileService.createProfile({ name, email, phone }, user.id);
  }

  async login(loginDto: LoginDto): Promise<LoginResponseDto> {
    const errorMessage: ErrorLocaleDto =
      AuthErrorLocale[AuthErrorCode.InvalidCredentials];
    const { identifier, password, platform } = loginDto;

    const userProfile =
      await this.profileService.getProfileWithUserCredInfo(identifier);

    if (!userProfile) {
      throw new HttpException(errorMessage, HttpStatus.UNAUTHORIZED);
    }

    const user = userProfile?.user;

    if (!user) {
      throw new HttpException(errorMessage, HttpStatus.UNAUTHORIZED);
    }

    const isPasswordValid = await this.comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new HttpException(errorMessage, HttpStatus.UNAUTHORIZED);
    }

    const hasPlatformAccess = user.platforms?.some((p) => p.name === platform);
    if (!hasPlatformAccess) {
      throw new UnauthorizedException(
        `You do not have access to the ${platform} platform.`,
      );
    }

    const userResponse = this.profileService.toUserResponse(
      userProfile,
      platform,
    );
    const token = this.generateJwt(userResponse, platform);

    const result = new LoginResponseDto();
    result.message = 'Login successful';
    result.token = token;
    result.user = userResponse;

    return result;
  }

  async getMe(user: JwtPayload) {
    const { id } = user;
    const isUserExist = await this.userService.checkUserExist(id);
    if (!isUserExist) {
      throw new UnauthorizedException('You are not authenticated');
    }
    return user;
  }

  async validateUser(
    emailOrPhone: string,
    password: string,
  ): Promise<UserEntity> {
    const user =
      await this.userService.getUserWithPasswordByIdentifier(emailOrPhone);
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
      email: user.email,
      phone: user.phone,
      role: user.role,
      name: user.name,
      platform: platform,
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
