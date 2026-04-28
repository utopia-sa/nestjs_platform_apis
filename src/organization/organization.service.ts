import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { UserService } from '../user/user.service';
import { UserEntity } from '../user/entities/user.entity';
import { MailService } from '../mail/mail.service';
import { ProfileService } from '../profile/profile.service';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { CreateAgentDto } from './dto/create-agent.dto';
import { UpdateAgentDto } from './dto/update-agent.dto';
import { RoleEnum } from '../user/role.enum';
import { PlatformEnum } from '../auth/platform.enum';
import { MailProviderTypeEnum } from '../mail/providers/mail-providors.enum';
import { UserIdentifierTypeEnum } from '../user/user-identifier-type.enum';
import { BusinessProfileEntity } from '../profile/b2b/entities/b2b-profile.entity';
import { ProfileStatusEnum } from '../profile/b2b/profile-status.enum';
import { PaginationSearchDto } from '../common';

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

    // 2. Check if user already exists on this platform
    const existingUser = await this.userService.getUserByIdentifierAndPlatform(
      email,
      PlatformEnum.B2B,
    );
    if (existingUser) {
      throw new HttpException(
        'A user with this email already exists on this platform',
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

  async getAgents(adminPayload: JwtPayload, queryParams: PaginationSearchDto) {
    return this.userService.getAgentsOfUser(adminPayload.id, queryParams);
  }

  async getAgentById(agentId: string, adminPayload: JwtPayload) {
    const { id } = adminPayload;
    const admin = await this.userService.findUserByIdWithProfileAndCompany(id);

    if (!admin) {
      throw new HttpException('Admin not found', HttpStatus.NOT_FOUND);
    }

    const agent =
      await this.userService.findUserByIdWithProfileAndCompany(agentId);

    if (!agent) {
      throw new HttpException('Agent not found', HttpStatus.NOT_FOUND);
    }

    if (
      agent.businessProfile?.company?.id !== admin.businessProfile?.company?.id
    ) {
      throw new HttpException(
        'You do not have permission to view this agent',
        HttpStatus.FORBIDDEN,
      );
    }

    return agent;
  }

  async updateAgent(
    agentId: string,
    dto: UpdateAgentDto,
    adminPayload: JwtPayload,
  ) {
    const agent = await this.getAgentById(agentId, adminPayload);

    await this.dataSource.transaction(async (manager) => {
      // Update email/phone in UserEntity if provided
      if (dto.email || dto.phone) {
        if (dto.email && dto.email !== agent.identifier) {
          const existingUser = await this.userService.findByEmailOrPhone(
            dto.email,
            dto.email,
          );
          if (existingUser && existingUser.id !== agent.id) {
            throw new HttpException(
              'A user with this email already exists',
              HttpStatus.BAD_REQUEST,
            );
          }
          agent.identifier = dto.email;
        }
        await manager.save(agent);
      }

      // Update BusinessProfileEntity fields
      if (dto.fullName || dto.jobTitle || dto.office || dto.phone) {
        const profile = agent.businessProfile;
        if (dto.fullName) profile.name = dto.fullName;
        if (dto.jobTitle) profile.jobTitle = dto.jobTitle;
        if (dto.office) profile.office = dto.office;
        if (dto.phone) profile.phone = dto.phone;
        await manager.save(profile);
      }
    });

    return { message: 'Agent updated successfully' };
  }

  async toggleAgentStatus(agentId: string, adminPayload: JwtPayload) {
    const agent = await this.getAgentById(agentId, adminPayload);

    agent.isActive = !agent.isActive;
    await this.dataSource.getRepository(UserEntity).save(agent);

    return {
      message: `Agent status updated to ${agent.isActive ? 'active' : 'inactive'}`,
    };
  }

  async deleteAgent(agentId: string, adminPayload: JwtPayload) {
    const agent = await this.getAgentById(agentId, adminPayload);

    await this.dataSource.transaction(async (manager) => {
      if (agent.businessProfile) {
        await manager.softDelete(
          BusinessProfileEntity,
          agent.businessProfile.id,
        );
      }
      await manager.softDelete(UserEntity, agent.id);
    });

    return { message: 'Agent deleted successfully' };
  }
}
