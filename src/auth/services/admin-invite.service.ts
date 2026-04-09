import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { UserService } from '../../user/user.service';
import { MailService } from '../../mail/mail.service';
import { ConfigService } from '../../config/config.service';
import { ProfileService } from '../../profile/profile.service';
import { JwtPayload } from '../payload/jwt.payload';
import { RegisterAdminIdentifierDto } from '../dto/register-admin-invite.dto';
import { RegisterByInviteDto } from '../dto/register-by-invite.dto';
import { RoleEnum } from '../../user/role.enum';
import { FrontendRouteEnum } from '../../config/sections/app/front-end-routes.enum';
import { MailProviderTypeEnum } from '../../mail/providers/mail-providors.enum';
import { AuthErrorCode } from '../errors/auth-errors.enum';
import { AuthErrorLocale } from '../errors/auth-errors.locale';
import { ConvertToAdminDto } from '../dto/convert-to-admin';
import { InviteTokenEntity } from '../../user/entities/invite-tokens.entity';
import { getIdentifierType } from '../../utils/identifier-type.util';
import { PlatformEnum } from '../platform.enum';

/**
 * Handles admin invitation and role conversion flows:
 * inviting new admins via email and converting existing users to admins.
 */
@Injectable()
export class AdminInviteService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
    private readonly configService: ConfigService,
    private readonly profileService: ProfileService,
    @InjectRepository(InviteTokenEntity)
    private readonly inviteTokenRepository: Repository<InviteTokenEntity>,
    private readonly dataSource: DataSource,
  ) {}

  async inviteAdmin(
    adminInviteDto: RegisterAdminIdentifierDto,
    inviter: JwtPayload,
  ) {
    if (!inviter || inviter.role !== RoleEnum.ADMIN) {
      throw new HttpException(
        'Only admins can invite other admins',
        HttpStatus.FORBIDDEN,
      );
    }

    const { identifier, platform } = adminInviteDto;

    const isUserExist = await this.userService.findByEmailOrPhone(
      identifier,
      identifier,
    );

    if (isUserExist) {
      throw new HttpException(
        AuthErrorLocale[AuthErrorCode.AccountExists],
        HttpStatus.BAD_REQUEST,
      );
    }

    // Replace any existing invite for this identifier
    await this.inviteTokenRepository.delete({ identifier });

    const token = this.jwtService.sign(
      {
        identifier,
        role: RoleEnum.ADMIN,
        platform,
      },
      { expiresIn: '24h' },
    );

    await this.inviteTokenRepository.save(
      this.inviteTokenRepository.create({ token, identifier, platform }),
    );

    const inviteUrl = `${this.configService.app.frontendAppUrl}/${FrontendRouteEnum.ADMIN_INVITE}?token=${token}`;

    await this.mailService.sendMail(
      {
        to: identifier,
        subject: 'ADMIN INVITATION',
        text: inviteUrl,
      },
      MailProviderTypeEnum.GMAIL,
    );
  }

  async registerByInvite(dto: RegisterByInviteDto) {
    const { token, password } = dto;

    let payload: {
      identifier: string;
      role: RoleEnum;
      platform: PlatformEnum;
    };
    try {
      payload = this.jwtService.verify(token);
    } catch {
      throw new HttpException(
        'Invalid or expired invite token',
        HttpStatus.BAD_REQUEST,
      );
    }

    const inviteRecord = await this.inviteTokenRepository.findOne({
      where: { token },
    });

    if (!inviteRecord) {
      throw new HttpException(
        'Invite token not found or already used',
        HttpStatus.BAD_REQUEST,
      );
    }

    const { identifier, role, platform } = payload;

    const isUserExist = await this.userService.findByEmailOrPhone(
      identifier,
      identifier,
    );

    if (isUserExist) {
      throw new HttpException(
        AuthErrorLocale[AuthErrorCode.AccountExists],
        HttpStatus.BAD_REQUEST,
      );
    }

    const salt = await bcrypt.genSalt(10);
    const encryptedPassword = await bcrypt.hash(password, salt);
    const identifierType = getIdentifierType(identifier);

    return await this.dataSource.transaction(async (manager) => {
      const user = await this.userService.createUserWithPlatform(
        { identifier, type: identifierType, password: encryptedPassword },
        role,
        platform,
        manager,
      );

      await manager
        .getRepository(InviteTokenEntity)
        .delete({ id: inviteRecord.id });

      const strategy = this.profileService.getStrategy(
        platform as PlatformEnum,
      );
      return strategy.createProfile({}, user.id, manager);
    });
  }

  async convertToAdmin(signedInUser: JwtPayload, userData: ConvertToAdminDto) {
    const { id: signedInUserId, platform: signedInPlatform } = signedInUser;
    const { userId } = userData;

    const userRecord = await this.userService.findUserById(userId);

    if (signedInUserId === userId) {
      throw new HttpException(
        'You cannot convert yourself to admin',
        HttpStatus.BAD_REQUEST,
      );
    }

    if (!userRecord) {
      throw new HttpException('User Not Found', HttpStatus.NOT_FOUND);
    }

    const platformName = (signedInPlatform as PlatformEnum) || PlatformEnum.B2C;
    
    if (userRecord.role?.name === RoleEnum.ADMIN) {
      throw new HttpException(
        'User Already Is Admin',
        HttpStatus.BAD_REQUEST,
      );
    }

    const roleToAssign = RoleEnum.ADMIN;
    await this.userService.updateUserRole(userId, platformName, roleToAssign);
  }
}
