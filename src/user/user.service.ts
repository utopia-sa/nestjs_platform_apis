import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { EntityManager, ILike, Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';
import { PlatformEntity } from './entities/platform.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import {
  B2C_ROLES,
  B2B_ROLES,
  DASHBOARD_ROLES,
  PLATFORM_ROLES,
} from './role.enum';
import { PaginationResponseDto } from '../common/dto/pagination-response.dto';
import { UserRoleEntity } from './entities/user-role.entity';
import { PlatformEnum } from '../auth/platform.enum';
import { CreateB2CProfileDto } from '../profile/b2c/dto/create-b2c-profile.dto';
import { UserResponseDto } from './dto/response/user-response.dto';
import { isEmail, isPhoneNumber } from 'class-validator';
import { ProfileStatusEnum } from '../profile/b2b/profile-status.enum';
import { UserStrategy } from './user-strategy.interface';
import { B2CUserStrategy } from './stratigies/b2c-user.strategy';
import { B2BUserStrategy } from './stratigies/b2b-user.strategy';

import { UserPlatformEntity } from './entities/user-platform.entity';

@Injectable()
export class UserService {
  private strategies = new Map<PlatformEnum, UserStrategy>();

  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,

    @InjectRepository(UserRoleEntity)
    private roleRepository: Repository<UserRoleEntity>,

    @InjectRepository(PlatformEntity)
    private platformRepository: Repository<PlatformEntity>,

    @InjectRepository(UserPlatformEntity)
    private userPlatformRepository: Repository<UserPlatformEntity>,

    private readonly b2cUserStrategy: B2CUserStrategy,
    private readonly b2bUserStrategy: B2BUserStrategy,
  ) {
    this.strategies.set(PlatformEnum.B2C, this.b2cUserStrategy);
    this.strategies.set(PlatformEnum.B2B, this.b2bUserStrategy);
  }

  async createUser(
    user: CreateUserDto,
    profile: CreateB2CProfileDto,
    roleName?: B2C_ROLES | B2B_ROLES | DASHBOARD_ROLES,
  ) {
    // This method seems legacy or for a specific use case.
    // Updating it to use the new structure.
    const platformName = PlatformEnum.B2C;
    const role = await this.roleRepository.findOneBy({
      name: roleName || B2C_ROLES.USER,
      platform: platformName,
    });
    if (!role) throw new Error(`Role ${roleName} not found`);

    const platform = await this.platformRepository.findOneBy({
      name: platformName,
    });

    let userEntity = await this.userRepository.findOneBy({
      identifier: user.identifier,
    });
    if (!userEntity) {
      userEntity = this.userRepository.create(user);
      userEntity = await this.userRepository.save(userEntity);
    }

    const userPlatform = this.userPlatformRepository.create({
      user: userEntity,
      platform: platform!,
      role: role!,
      isActive: true,
      profile: {
        ...profile,
        country: profile.countryId ? { id: profile.countryId } : undefined,
        city: profile.cityId ? { id: profile.cityId } : undefined,
      },
    });
    await this.userPlatformRepository.save(userPlatform);
    return userEntity;
  }

  async createUserWithPlatform(
    user: CreateUserDto,
    roleName: B2C_ROLES | B2B_ROLES | DASHBOARD_ROLES,
    platformName: string,
    manager?: EntityManager,
  ) {
    const roleRepo = manager
      ? manager.getRepository(UserRoleEntity)
      : this.roleRepository;
    const platformRepo = manager
      ? manager.getRepository(PlatformEntity)
      : this.platformRepository;
    const userRepo = manager
      ? manager.getRepository(UserEntity)
      : this.userRepository;
    const userPlatformRepo = manager
      ? manager.getRepository(UserPlatformEntity)
      : this.userPlatformRepository;

    const role = await roleRepo.findOneBy({
      name: roleName,
      platform: platformName,
    });
    if (!role) throw new Error(`Role ${roleName} not found`);

    const platform = await platformRepo.findOneBy({
      name: platformName,
    });

    if (!platform) throw new Error(`Platform ${platformName} not found`);

    let userEntity = await userRepo.findOneBy({ identifier: user.identifier });
    if (!userEntity) {
      userEntity = userRepo.create(user);
      userEntity = await userRepo.save(userEntity);
    }

    const userPlatform = userPlatformRepo.create({
      user: userEntity,
      role: role!,
      platform: platform!,
      isActive:
        platform.name === PlatformEnum.B2C ||
        platform.name === PlatformEnum.DASHBOARD
          ? true
          : false,
      b2bProfileStatus:
        platform.name === PlatformEnum.B2B ? ProfileStatusEnum.Init : null,
    });
    await userPlatformRepo.save(userPlatform);
    return userEntity;
  }

  async findUserByIdentifier(identifier: string) {
    return await this.userRepository.findOne({
      where: { identifier: identifier },
    });
  }

  async findUserById(id: string) {
    return await this.userRepository.findOne({
      where: { id: id },
      relations: { userPlatforms: { platform: true, role: true } },
    });
  }

  async findUserWithOtps(identifier: string) {
    return await this.userRepository.findOne({
      where: {
        identifier: identifier,
      },
      relations: { otps: true },
      order: { otps: { createdDate: 'DESC' } },
    });
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return await this.userRepository.findOne({ where: { identifier: email } });
  }

  async findByPhone(phone: string) {
    return await this.userRepository.findOne({ where: { identifier: phone } });
  }

  async findByEmailOrPhone(
    email: string,
    phone: string,
  ): Promise<UserEntity | null> {
    return await this.userRepository.findOne({
      where: [{ identifier: email }, { identifier: phone }],
    });
  }

  async getUserWithPlatformByIdentifier(
    identifier: string,
  ): Promise<UserEntity | null> {
    return await this.userRepository.findOne({
      where: { identifier: identifier },
      relations: { userPlatforms: { platform: true } },
    });
  }

  async getUserByIdentifierAndPlatform(
    identifier: string,
    platform: PlatformEnum,
  ): Promise<UserEntity | null> {
    return await this.userRepository.findOne({
      where: {
        identifier: identifier,
        userPlatforms: { platform: { name: platform } },
      },
      relations: { userPlatforms: { platform: true, role: true }, otps: true },
    });
  }

  async getUserWithPasswordByIdentifier(
    identifier: string,
    platform: PlatformEnum,
  ): Promise<UserEntity | null> {
    // Select password manually because it's excluded on the entity
    return await this.userRepository
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.userPlatforms', 'up')
      .leftJoinAndSelect('up.platform', 'platform')
      .leftJoinAndSelect('up.role', 'role')
      .addSelect('user.password')
      .where('user.identifier = :identifier', { identifier })
      .andWhere('platform.name = :platform', { platform })
      .getOne();
  }

  async updateUserPassword(userId: string, password: string) {
    await this.userRepository.update({ id: userId }, { password: password });
  }

  async updateUserRole(
    userId: string,
    platformName: string,
    roleName: B2C_ROLES | B2B_ROLES | DASHBOARD_ROLES,
  ) {
    const role = await this.roleRepository.findOneBy({
      name: roleName,
      platform: platformName,
    });
    if (!role)
      throw new Error(
        `Role ${roleName} for platform ${platformName} not found`,
      );

    const userPlatform = await this.userPlatformRepository.findOneBy({
      user: { id: userId },
      platform: { name: platformName },
    });

    if (!userPlatform)
      throw new Error(`User not found on platform ${platformName}`);

    await this.userPlatformRepository.update(
      { id: userPlatform.id },
      { role: role },
    );
  }

  async getStudents(
    limit: number,
    offset: number,
    nameSearchString?: string,
    emailSearchString?: string,
    phoneSearchString?: string,
  ) {
    return this.getUsersByRole(
      B2C_ROLES.USER,
      PlatformEnum.B2C,
      limit,
      offset,
      nameSearchString,
      emailSearchString,
      phoneSearchString,
    );
  }

  async getAdmins(
    limit: number,
    offset: number,
    nameSearchString?: string,
    emailSearchString?: string,
    phoneSearchString?: string,
  ) {
    return this.getUsersByRole(
      PLATFORM_ROLES.DASHBOARD.ADMIN,
      PlatformEnum.DASHBOARD,
      limit,
      offset,
      nameSearchString,
      emailSearchString,
      phoneSearchString,
    );
  }

  private async getUsersByRole(
    role: B2C_ROLES | B2B_ROLES | DASHBOARD_ROLES,
    platform: PlatformEnum,
    limit: number,
    offset: number,
    nameSearchString?: string,
    emailSearchString?: string,
    phoneSearchString?: string,
  ) {
    // This needs to be joined correctly with profiles which are now on UserPlatform
    const [items, total] = await this.userPlatformRepository.findAndCount({
      where: {
        role: { name: role },
        platform: { name: platform },
        // Add profile searches here if needed, but profiles are platform-specific
      },
      skip: (offset - 1) * limit,
      take: limit,
      relations: { user: true, profile: true, businessProfile: true },
    });

    // Map back to UserEntity structure for consistency if needed, or update response
    const users = items.map((up) => {
      const user = up.user;
      // Temporarily link back for toUserResponse compatibility if needed
      return user;
    });

    return new PaginationResponseDto(users, total, users.length, offset);
  }

  async checkUserExist(userId: string) {
    return await this.userRepository.exists({ where: { id: userId } });
  }

  async updateUser(
    userId: string,
    data: Partial<UserEntity>,
    manager?: EntityManager,
  ) {
    const userRepo = manager
      ? manager.getRepository(UserEntity)
      : this.userRepository;
    return await userRepo.update({ id: userId }, data);
  }

  toUserResponse(user: UserEntity, platformName: PlatformEnum) {
    const userPlatform = user.userPlatforms?.find(
      (up) => up.platform.name === platformName,
    );
    if (!userPlatform) {
      throw new Error(`User does not belong to platform ${platformName}`);
    }

    const userResponse = new UserResponseDto();
    userResponse.id = user.id;
    userResponse.identifier = user.identifier;
    userResponse.email = isEmail(user.identifier) ? user.identifier : null;
    userResponse.phone = isPhoneNumber(user.identifier)
      ? user.identifier
      : null;

    userResponse.role = userPlatform.role?.name as
      | B2C_ROLES
      | B2B_ROLES
      | DASHBOARD_ROLES;
    userResponse.platform = platformName;
    userResponse.b2bProfileStatus = userPlatform.b2bProfileStatus;

    return userResponse;
  }

  getStrategy(platform: PlatformEnum): UserStrategy {
    const strategy = this.strategies.get(platform);
    if (!strategy) {
      throw new HttpException(
        `User strategy for platform ${platform} not found`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
    return strategy;
  }
}
