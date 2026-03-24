import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../../user/user.service';
import { MailService } from '../../mail/mail.service';
import { ConfigService } from '../../config/config.service';
import { JwtPayload } from '../payload/jwt.payload';
import { RegisterAdminIdentifierDto } from '../dto/register-admin-invite.dto';
import { PendingAdminDto } from '../../user/dto/create-pending-admin.dto';
import { plainToInstance } from 'class-transformer';
import { RoleEnum } from '../../user/role.enum';
import { FrontendRouteEnum } from '../../config/sections/app/front-end-routes.enum';
import { MailProviderTypeEnum } from '../../mail/providers/mail-providors.enum';
import { AuthErrorCode } from '../errors/auth-errors.enum';
import { AuthErrorLocale } from '../errors/auth-errors.locale';
import { ConvertToAdminDto } from '../dto/convert-to-admin';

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

    const { identifier } = adminInviteDto;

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

    let pendingUser = await this.userService.findPendingUser(identifier);

    if (!pendingUser) {
      const adminInviteDtoWithDefaults = plainToInstance(
        PendingAdminDto,
        adminInviteDto,
      );
      const token = this.createInvitationToken(adminInviteDtoWithDefaults);
      adminInviteDtoWithDefaults.inviteToken = token;

      pendingUser = await this.userService.createPendingAdmin(
        adminInviteDtoWithDefaults,
      );
    }

    const inviteUrl = `${this.configService.app.frontendAppUrl}/${FrontendRouteEnum.ADMIN_INVITE}?identifier=${pendingUser.inviteToken?.token}`;

    await this.mailService.sendMail(
      {
        to: identifier,
        subject: 'ADMIN INVITATION',
        text: inviteUrl,
      },
      MailProviderTypeEnum.GMAIL,
    );

    return pendingUser;
  }

  createInvitationToken(adminInfo: PendingAdminDto): string {
    const invitePayload = { ...adminInfo };
    return this.jwtService.sign(invitePayload, { expiresIn: '24h' });
  }

  async convertToAdmin(signedInUser: JwtPayload, userData: ConvertToAdminDto) {
    const { id: signedInUserId } = signedInUser;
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

    if (userRecord.role.name === RoleEnum.ADMIN) {
      throw new HttpException('User Already Is Admin', HttpStatus.BAD_REQUEST);
    }

    await this.userService.updateUserRole(userId, RoleEnum.ADMIN);
  }
}
