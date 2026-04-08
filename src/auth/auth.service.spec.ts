import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UserService } from '../../user/user.service';
import { B2CProfileService } from '../../profile/b2c/b2c-profile.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '../../config/config.service';
import { OtpFlowService } from './otp-flow.service';
import {
  HttpException,
  HttpStatus,
  UnauthorizedException,
} from '@nestjs/common';
import { B2C_ROLES, B2B_ROLES } from 'src/user/role.enum';
import { AuthErrorCode } from '../errors/auth-errors.enum';
import { AuthErrorLocale } from '../errors/auth-errors.locale';

describe('AuthService', () => {
  let authService: AuthService;
  let userService: jest.Mocked<UserService>;
  let b2cProfileService: jest.Mocked<B2CProfileService>;
  let jwtService: jest.Mocked<JwtService>;
  let configService: jest.Mocked<ConfigService>;
  let otpFlowService: jest.Mocked<OtpFlowService>;

  beforeEach(async () => {
    // Creating Mock Providers
    const mockUserService = {
      findByEmailOrPhone: jest.fn(),
      findPendingUser: jest.fn(),
      createPendingUser: jest.fn(),
      findPendingUserByEmailOrPhone: jest.fn(),
      createActiveUser: jest.fn(),
      removePendingUser: jest.fn(),
      checkUserExist: jest.fn(),
      getUserWithPasswordByIdentifier: jest.fn(),
    };

    const mockProfileService = {
      createProfile: jest.fn(),
      getProfileWithUserCredInfo: jest.fn(),
      toUserResponse: jest.fn(),
    };

    const mockJwtService = {
      sign: jest.fn(),
    };

    const mockConfigService = {
      app: {
        registerExpandation: 15, // minutes
      },
    };

    const mockOtpFlowService = {
      generateAndSendOtp: jest.fn(),
      createOtpForPendingUser: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UserService, useValue: mockUserService },
        { provide: B2CProfileService, useValue: mockProfileService },
        { provide: JwtService, useValue: mockJwtService },
        { provide: ConfigService, useValue: mockConfigService },
        { provide: OtpFlowService, useValue: mockOtpFlowService },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
    userService = module.get(UserService);
    b2cProfileService = module.get(B2CProfileService);
    jwtService = module.get(JwtService);
    configService = module.get(ConfigService);
    otpFlowService = module.get(OtpFlowService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(authService).toBeDefined();
    });
  });

  describe('registerIdentifier', () => {
    it('should throw an error if a non-admin tries to register with admin role', async () => {
      const userIdentifier: any = {
        identifier: 'test@example.com',
        type: 'email',
        lang: 'en',
      };
      const jwtPayload: any = { role: B2C_ROLES.USER };

      await expect(
        authService.registerIdentifier(userIdentifier, jwtPayload),
      ).rejects.toThrow('Permission denied: Only admin role is allowed.');
    });

    it('should throw an HttpException if the user already exists', async () => {
      const userIdentifier: any = {
        identifier: 'existing@example.com',
        type: 'email',
        lang: 'en',
      };
      const jwtPayload: any = undefined; // No requester

      userService.findByEmailOrPhone.mockResolvedValueOnce({ id: '1' } as any);

      await expect(
        authService.registerIdentifier(userIdentifier, jwtPayload),
      ).rejects.toThrow(
        new HttpException(
          AuthErrorLocale[AuthErrorCode.AccountExists],
          HttpStatus.BAD_REQUEST,
        ),
      );

      expect(userService.findByEmailOrPhone).toHaveBeenCalledWith(
        'existing@example.com',
        'existing@example.com',
      );
    });

    it('should create a pending user and trigger OTP flow if user does not exist', async () => {
      const userIdentifier: any = {
        identifier: 'new@example.com',
        type: 'email',
        lang: 'en',
      };
      const jwtPayload: any = undefined;

      userService.findByEmailOrPhone.mockResolvedValueOnce(null);
      userService.findPendingUser.mockResolvedValueOnce(null);

      const mockedPendingUser = {
        id: 'pending-id',
        identifier: 'new@example.com',
      };
      userService.createPendingUser.mockResolvedValueOnce(
        mockedPendingUser as any,
      );
      otpFlowService.generateAndSendOtp.mockResolvedValueOnce('123456');

      await authService.registerIdentifier(userIdentifier, jwtPayload);

      expect(userService.createPendingUser).toHaveBeenCalledWith({
        ...userIdentifier,
        role: B2C_ROLES.USER, // Auto-assigned
      });
      expect(otpFlowService.generateAndSendOtp).toHaveBeenCalledWith(
        'email',
        mockedPendingUser,
        'en',
      );
      expect(otpFlowService.createOtpForPendingUser).toHaveBeenCalledWith(
        mockedPendingUser,
        '123456',
        expect.any(String), // OtpPurposeEnum.ACCOUNT_REGISTRATION
      );
    });
  });

  describe('login', () => {
    it('should throw an UnauthorizedException if the user profile does not exist', async () => {
      b2cProfileService.getProfileWithUserCredInfo.mockResolvedValueOnce(null);

      await expect(
        authService.login({
          identifier: 'wrong@test.com',
          password: 'password',
        }),
      ).rejects.toThrow(
        new HttpException(
          AuthErrorLocale[AuthErrorCode.InvalidCredentials],
          HttpStatus.UNAUTHORIZED,
        ),
      );
    });

    it('should throw an UnauthorizedException if the password does not match', async () => {
      const mockProfile: any = { user: { password: 'hashedpassword' } };
      b2cProfileService.getProfileWithUserCredInfo.mockResolvedValueOnce(
        mockProfile,
      );

      jest.spyOn(authService, 'comparePassword').mockResolvedValueOnce(false);

      await expect(
        authService.login({
          identifier: 'test@test.com',
          password: 'wrongpassword',
        }),
      ).rejects.toThrow(
        new HttpException(
          AuthErrorLocale[AuthErrorCode.InvalidCredentials],
          HttpStatus.UNAUTHORIZED,
        ),
      );
    });

    it('should return a LoginResponseDto string token if credentials are valid', async () => {
      const mockProfile: any = { user: { password: 'hashedpassword' } };
      b2cProfileService.getProfileWithUserCredInfo.mockResolvedValueOnce(
        mockProfile,
      );

      jest.spyOn(authService, 'comparePassword').mockResolvedValueOnce(true);

      const mockUserResponse: any = { id: '1', email: 'test@test.com' };
      b2cProfileService.toUserResponse.mockReturnValueOnce(mockUserResponse);
      jwtService.sign.mockReturnValueOnce('mock-jwt-token');

      const result = await authService.login({
        identifier: 'test@test.com',
        password: 'password',
      });

      expect(result.message).toBe('Login successful');
      expect(result.token).toBe('mock-jwt-token');
      expect(result.user).toEqual(mockUserResponse);
    });
  });

  describe('getMe', () => {
    it('should throw UnauthorizedException if the user does not exist in the db', async () => {
      userService.checkUserExist.mockResolvedValueOnce(false);

      await expect(authService.getMe({ id: 'unknown' } as any)).rejects.toThrow(
        new UnauthorizedException('You are not authenticated'),
      );
    });

    it('should return the jwt payload if the user exists', async () => {
      userService.checkUserExist.mockResolvedValueOnce(true);
      const payload: any = { id: 'valid-id' };

      const result = await authService.getMe(payload);
      expect(result).toEqual(payload);
    });
  });
});
