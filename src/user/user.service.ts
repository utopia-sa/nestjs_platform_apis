import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { EntityManager, ILike, Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';
import { PlatformEntity } from './entities/platform.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { B2C_ROLES, B2B_ROLES } from './role.enum';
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

    private readonly b2cUserStrategy: B2CUserStrategy,
    private readonly b2bUserStrategy: B2BUserStrategy,
  ) {
    this.strategies.set(PlatformEnum.B2C, this.b2cUserStrategy);
    this.strategies.set(PlatformEnum.B2B, this.b2bUserStrategy);
  }

  async createUser(
    user: CreateUserDto,
    profile: CreateB2CProfileDto,
    roleName?: B2C_ROLES | B2B_ROLES,
  ) {
    const role = await this.roleRepository.findOneBy({
      name: roleName || B2C_ROLES.USER,
    });
    if (!role) throw new Error(`Role ${roleName} not found`);

    const userEntity = this.userRepository.create({
      ...user,
      profile: {
        ...profile,
        country: { id: profile.countryId },
        city: { id: profile.cityId },
      },
      role: role,
    });
    return await this.userRepository.save(userEntity);
  }

  async createUserWithPlatform(
    user: CreateUserDto,
    roleName: B2C_ROLES | B2B_ROLES,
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

    const role = await roleRepo.findOneBy({
      name: roleName,
      platform: platformName,
    });
    if (!role) throw new Error(`Role ${roleName} not found`);

    const platform = await platformRepo.findOneBy({
      name: platformName,
    });

    if (!platform) throw new Error(`Platform ${platformName} not found`);

    const userEntity = userRepo.create({
      ...user,
      role,
      platform,
      isActive: platform.name === PlatformEnum.B2C ? true : false,
      b2bProfileStatus:
        platform.name === PlatformEnum.B2B ? ProfileStatusEnum.Init : null,
    });
    return await userRepo.save(userEntity);
  }

  async findUserByIdentifier(identifier: string) {
    return await this.userRepository.findOne({
      where: { identifier: identifier },
    });
  }

  async findUserById(id: string) {
    return await this.userRepository.findOne({
      where: { id: id },
      relations: { platform: true, role: true },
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
      relations: { platform: true },
    });
  }

  async getUserByIdentifierAndPlatform(
    identifier: string,
    platform: PlatformEnum,
  ): Promise<UserEntity | null> {
    return await this.userRepository.findOne({
      where: { identifier: identifier, platform: { name: platform } },
      relations: { platform: true, otps: true, role: true },
    });
  }

  async getUserWithPasswordByIdentifier(
    identifier: string,
    platform: PlatformEnum,
  ): Promise<UserEntity | null> {
    return await this.userRepository.findOne({
      select: {
        id: true,
        identifier: true,
        password: true,
        role: { name: true },
        platform: { name: true },
        b2bProfileStatus: true,
      },
      where: {
        identifier: identifier,
        platform: { name: platform },
      },
      relations: { platform: true, role: true },
    });
  }

  async updateUserPassword(userId: string, password: string) {
    await this.userRepository.update({ id: userId }, { password: password });
  }

  async updateUserRole(userId: string, roleName: B2C_ROLES | B2B_ROLES) {
    const role = await this.roleRepository.findOneBy({ name: roleName });
    if (!role) throw new Error(`Role ${roleName} not found`);
    await this.userRepository.update({ id: userId }, { role: role });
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
      B2C_ROLES.ADMIN,
      limit,
      offset,
      nameSearchString,
      emailSearchString,
      phoneSearchString,
    );
  }

  private async getUsersByRole(
    role: B2C_ROLES | B2B_ROLES,
    limit: number,
    offset: number,
    nameSearchString?: string,
    emailSearchString?: string,
    phoneSearchString?: string,
  ) {
    const [items, total] = await this.userRepository.findAndCount({
      where: {
        role: { name: role },
        profile: {
          name: nameSearchString ? ILike(`%${nameSearchString}%`) : undefined,
          email: emailSearchString
            ? ILike(`%${emailSearchString}%`)
            : undefined,
          phone: phoneSearchString
            ? ILike(`%${phoneSearchString}%`)
            : undefined,
        },
      },
      skip: (offset - 1) * limit,
      take: limit,
      relations: { profile: true },
    });

    return new PaginationResponseDto(items, total, items.length, offset);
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

  toUserResponse(user: UserEntity) {
    const userResponse = new UserResponseDto();
    userResponse.id = user.id;
    userResponse.email = isEmail(user.identifier) ? user.identifier : null;
    userResponse.phone = isPhoneNumber(user.identifier)
      ? user.identifier
      : null;

    userResponse.role = user.role?.name as B2C_ROLES | B2B_ROLES;
    userResponse.platform = user.platform.name;
    userResponse.b2bProfileStatus = user.b2bProfileStatus;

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
