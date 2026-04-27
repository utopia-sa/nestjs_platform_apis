import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { UserService } from '../../user/user.service';
import { MailService } from '../../mail/mail.service';
import { ProfileService } from '../../profile/profile.service';
import { JwtPayload } from '../payload/jwt.payload';
import { CreateAgentDto } from '../dto/create-agent.dto';
import { RoleEnum } from '../../user/role.enum';
import { PlatformEnum } from '../platform.enum';
import { MailProviderTypeEnum } from '../../mail/providers/mail-providors.enum';
import { UserIdentifierTypeEnum } from '../../user/user-identifier-type.enum';
import { UserEntity } from '../../user/entities/user.entity';
import { BusinessProfileEntity } from '../../profile/b2b/entities/b2b-profile.entity';
import { ProfileStatusEnum } from '../../profile/b2b/profile-status.enum';
import { PaginationQueryDto, PaginationResponseDto } from 'src/common';

@Injectable()
export class OrganizationService {
  constructor(
    private readonly userService: UserService,
    private readonly mailService: MailService,
    private readonly profileService: ProfileService,
    private readonly dataSource: DataSource,
  ) {}

  async createAgent(dto: CreateAgentDto, adminPayload: JwtPayload) {
    const { email, fullName, phone, jobTitle, office, status } = dto;

    // 1. Verify admin and get company
    const { id } = adminPayload;
    const admin = await this.userService.findUserByIdWithProfileAndCompany(id);

    if (!admin || admin.role?.name !== RoleEnum.ORGANIZATION_ADMIN) {
      throw new HttpException(
        'Only organization admins can create agents',
        HttpStatus.FORBIDDEN,
      );
    }
    console.log(admin.businessProfile.company);
    if (!admin.businessProfile?.company) {
      throw new HttpException(
        'Admin must have an associated company',
        HttpStatus.BAD_REQUEST,
      );
    }

    if (admin.businessProfile.status !== ProfileStatusEnum.APPROVED) {
      throw new HttpException(
        'Your profile must be approved before you can add agents',
        HttpStatus.FORBIDDEN,
      );
    }

    // 2. Check if user already exists
    const existingUser = await this.userService.findByEmailOrPhone(
      email,
      email,
    );
    if (existingUser) {
      throw new HttpException(
        'A user with this email already exists',
        HttpStatus.BAD_REQUEST,
      );
    }

    // 3. Generate random password
    const randomPassword = crypto.randomBytes(4).toString('hex'); // 8 characters
    const salt = await bcrypt.genSalt(10);
    const encryptedPassword = await bcrypt.hash(randomPassword, salt);
    const identifierType = UserIdentifierTypeEnum.Email;

    // 4. Create user and profile in transaction
    const result = await this.dataSource.transaction(async (manager) => {
      // Create User
      const user = await this.userService.createUserWithPlatform(
        {
          identifier: email,
          type: identifierType,
          password: encryptedPassword,
        },
        RoleEnum.AGENT,
        PlatformEnum.B2B,
        manager,
      );

      // Set createdBy and isActive
      user.createdBy = { id: admin.id } as any;
      if (status) {
        user.isActive = status === 'active';
      }
      await manager.save(user);

      // Create Business Profile
      const profileStrategy = this.profileService.getStrategy(PlatformEnum.B2B);
      const profile = (await profileStrategy.createProfile(
        { email: email, phone: phone || email },
        user.id,
        manager,
      )) as BusinessProfileEntity;

      // Assign to the same company and set details
      profile.company = { id: admin.businessProfile.company.id } as any;
      profile.name = fullName;
      profile.jobTitle = jobTitle;
      profile.office = office;
      profile.status = ProfileStatusEnum.APPROVED;
      profile.isApproved = true;

      await manager.save(profile);

      return { user, randomPassword };
    });

    // 5. Send email
    try {
      await this.mailService.sendMail(
        {
          to: email,
          subject: 'Your Utopia Agent Account',
          text: `Hello ${fullName},\n\nYour account has been created as an Agent for ${admin.businessProfile.company.name}.\n\nYour temporary password is: ${result.randomPassword}\n\nPlease login and change your password.`,
        },
        MailProviderTypeEnum.GMAIL,
      );
    } catch (error) {
      console.error('Failed to send welcome email', error);
    }

    return {
      message: 'Agent created successfully. Password sent to their email.',
      userId: result.user.id,
      randomPassword: result.randomPassword,
    };
  }

  async getAgents(adminPayload: JwtPayload, queryParams: PaginationQueryDto) {
    const { id } = adminPayload;
    const { limit, offset } = queryParams;

    const [items, total] = await this.dataSource
      .getRepository(UserEntity)
      .findAndCount({
        where: {
          createdBy: { id },
        },
        relations: {
          businessProfile: true,
        },
        take: limit,
        skip: (offset - 1) * limit,
        order: {
          createdDate: 'DESC',
        },
      });

    return new PaginationResponseDto(items, total, items.length, offset);
  }
}
