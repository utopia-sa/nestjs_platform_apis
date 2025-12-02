import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';

import { UserService } from '../user/user.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login-user.dto';
import { JwtService } from '@nestjs/jwt';
import { UserEntity } from '../user/user.entity';
import { JwtPayload } from './payload/jwt.payload';
import { LoginResponseDto } from './dto/response/login-response.dto';
import { UserResponseDto } from 'src/user/dto/response/user-response.dto';
import { RegisterIdentifierDto } from './dto/register-identifier.dto';
import { RegisterInfoDto } from './dto/register-password.dto';
import { PendingUserDto } from 'src/user/dto/create-pending-user.dto';
import { OtpService } from 'src/otp/otp.service';
import { MailService } from 'src/mail/mail.service';
import { UserIdentifierTypeEnum } from 'src/user/user-identifier-type.enum';
import { MailProviderTypeEnum } from 'src/mail/providers/mail-providors.enum';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { PendingUserEntity } from 'src/user/pending-user.entity';
import { ProfileService } from 'src/profile/profile.service';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private profileService: ProfileService,
    private jwtService: JwtService,
    private otpService: OtpService,
    private mailService: MailService,
  ) {}

  // async register(createUserDto: RegisterDto) {
  //   const isUserExist = await this.userService.findByEmailOrPhone(
  //     createUserDto.email,
  //     createUserDto.phone,
  //   );
  //   if (isUserExist) {
  //     throw new HttpException(
  //       'Account already exists with the provided credentials',
  //       HttpStatus.BAD_REQUEST,
  //     );
  //   }

  //   const user: CreateUserDto = createUserDto as CreateUserDto;
  //   user.role = RoleEnum.USER;
  //   user.password = await this.hashPassword(createUserDto.password);

  //   const profile: CreateProfileDto = createUserDto as CreateProfileDto;

  //   return this.userService.createUser(user, profile);
  // }

  async registerIdentifier(userIdentifier: RegisterIdentifierDto) {
    const { identifier, type } = userIdentifier;

    const isUserExist = await this.userService.findByEmailOrPhone(
      identifier,
      identifier,
    );

    if (isUserExist) {
      throw new HttpException(
        'Account already exists with the provided credentials',
        HttpStatus.BAD_REQUEST,
      );
    }

    const pendingUser = await this.userService.findPendingUser(identifier);
    // console.log('EXIST', pendingUser);

    let pendingUserRecord: PendingUserEntity;
    if (pendingUser) {
      await this.userService.expandExpiration(pendingUser);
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
      // await this.mailService.sendMail(
      //   {
      //     to: identifier,
      //     subject: 'Otp Verification',
      //     text: otpCode,
      //   },
      //   MailProviderTypeEnum.GMAIL,
      // );
    }

    await this.otpService.createOtpRecordForPendingUsers(
      pendingUserRecord,
      otpCode,
    );
  }

  async verifyOtp(verifyOtp: VerifyOtpDto) {
    const errorMessage = `INVALID VERIFICATION`;

    const pendingUser = await this.userService.findPendingUserWithOtps(
      verifyOtp.identifier,
    );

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
    if (!isValid) {
      throw new HttpException(`INVALID OTP`, HttpStatus.BAD_REQUEST);
    }
    await this.userService.makePendingUserVerified(pendingUser);
  }

  ensureContactProvided(email?: string, phone?: string): void {
    if (!email && !phone) {
      throw new Error('Either phone or email must be provided.');
    }
  }

  async registerPassword(userInfo: RegisterInfoDto) {
    const { name, email, phone, password } = userInfo;
    if (!email && !phone) {
      throw new HttpException(
        'Either phone or email must be provided.',
        HttpStatus.BAD_REQUEST,
      );
    }
    const pendingUser = await this.userService.findPendingUserByEmailOrPhone(
      email,
      phone,
    );

    if (!pendingUser) {
      throw new HttpException(`User  Not Exist`, HttpStatus.BAD_REQUEST);
    }

    if (pendingUser.deletedDate) {
      throw new HttpException(
        `supposed that user is already exist so plz login or contact the support`,
        HttpStatus.BAD_REQUEST,
      );
    }

    const encryptedPassword = await this.hashPassword(password);
    const user = await this.userService.createActiveUser({
      identifier: pendingUser.identifier,
      type: pendingUser.type,
      password: encryptedPassword,
    });

    await this.userService.removePendingUser(pendingUser);

    const profileUser = await this.profileService.createProfile(
      {
        name: name,
        email:
          (email ?? pendingUser.type === UserIdentifierTypeEnum.Email)
            ? user.identifier
            : undefined,
        phone:
          (phone ?? pendingUser.type === UserIdentifierTypeEnum.Phone)
            ? user.identifier
            : undefined,
      },
      user.id,
    );
    return profileUser;
  }

  async login(loginDto: LoginDto) {
    const user = await this.userService.getUserWithPasswordByEmailOrPhone(
      loginDto.identifier,
    );

    // console.log(user);

    if (!user) {
      throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
      // return { message: 'Login successful', token: 'fake-jwt-token' }; // Placeholder response
    }

    const isPasswordValid = await this.comparePassword(
      loginDto.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
    }

    const userResponse = this.userService.toUserResponse(user);
    const token = this.generateJwt(userResponse);

    const result = new LoginResponseDto();
    result.message = 'Login successful';
    result.token = token;
    result.user = userResponse;

    return result;
  }

  //   private generateToken(user: any): string {
  //     // Logic for token generation (JWT or other)
  //     return 'jwt-token'; // Placeholder for a generated token
  //   }

  async hashPassword(password: string) {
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
      await this.userService.getUserWithPasswordByEmailOrPhone(emailOrPhone);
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
