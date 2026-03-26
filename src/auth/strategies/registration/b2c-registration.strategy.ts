import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { IRegistrationStrategy } from '../../interfaces/registration-strategy.interface';
import { RegisterIdentifierDto } from '../../dto/register-identifier.dto';
import { UserService } from '../../../user/user.service';
import { OtpFlowService } from '../../services/otp-flow.service';
import { getIdentifierType } from '../../../utils/identifier-type.util';
import { AuthErrorCode } from '../../errors/auth-errors.enum';
import { AuthErrorLocale } from '../../errors/auth-errors.locale';
import { PendingUserDto } from '../../../user/dto/create-pending-user.dto';
import { RoleEnum } from '../../../user/role.enum';
import { PendingUserEntity } from '../../../user/entities/pending-user.entity';
import { OtpPurposeEnum } from '../../../otp/otp-purpose.enum';

@Injectable()
export class B2cRegistrationStrategy implements IRegistrationStrategy {
  constructor(
    private readonly userService: UserService,
    private readonly otpFlowService: OtpFlowService,
  ) {}

  async registerIdentifier(
    userIdentifier: RegisterIdentifierDto,
  ): Promise<void> {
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

    let pendingUserRecord: PendingUserEntity;

    const pendingUser =
      await this.userService.findPendingUserByIdentifierAndPlatform(
        identifier,
        platform,
      );

    if (pendingUser) {
      pendingUserRecord = pendingUser;
    } else {
      const pendingUserDto: PendingUserDto = {
        ...userIdentifier,
        type: identifierType,
        role: RoleEnum.USER,
      };
      pendingUserRecord =
        await this.userService.createPendingUser(pendingUserDto);
    }

    const otpCode = await this.otpFlowService.generateAndSendOtp(
      identifierType,
      pendingUserRecord,
      lang,
    );

    await this.otpFlowService.createOtpForPendingUser(
      pendingUserRecord,
      otpCode,
      OtpPurposeEnum.ACCOUNT_REGISTRATION,
    );
  }
}
