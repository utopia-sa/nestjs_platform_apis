import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { EntityManager, Repository, ILike, FindOptionsWhere } from 'typeorm';
import { UserEntity } from './entities/user.entity';
import { PlatformEntity } from './entities/platform.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { RoleEnum } from './role.enum';
import { PaginationResponseDto } from '../common/dto/pagination-response.dto';
import { RoleEntity } from './entities/role.entity';
import { PlatformEnum } from '../auth/platform.enum';
import { CreateB2CProfileDto } from '../profile/b2c/dto/create-b2c-profile.dto';
import { UserResponseDto } from './dto/response/user-response.dto';
import { isEmail, isPhoneNumber } from 'class-validator';
import { UserStrategy } from './user-strategy.interface';
import { B2CUserStrategy } from './stratigies/b2c-user.strategy';
import { B2BUserStrategy } from './stratigies/b2b-user.strategy';
import { PaginationQueryDto, PaginationSearchDto } from 'src/common';
import { AgentQueryParamDto } from 'src/organization/dto/agent-query-param.dto';
import { StatusEnum } from 'src/application/status.enum';
import { AgentStatus } from 'src/organization/agent-status.enum';

@Injectable()
export class UserService {
  private strategies = new Map<PlatformEnum, UserStrategy>();

  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,

    @InjectRepository(RoleEntity)
    private roleRepository: Repository<RoleEntity>,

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
    roleName?: RoleEnum,
  ) {
    const role = await this.roleRepository.findOne({
      where: { name: roleName || RoleEnum.USER },
      relations: { allowedPlatforms: true },
    });
    if (!role) throw new Error(`Role ${roleName} not found`);

    let userEntity = await this.userRepository.findOneBy({
      identifier: user.identifier,
    });
    if (!userEntity) {
      userEntity = this.userRepository.create({
        ...user,
        role: role,
      });
      userEntity = await this.userRepository.save(userEntity);
    } else {
      userEntity.role = role;
      await this.userRepository.save(userEntity);
    }

    return userEntity;
  }

  async createUserWithPlatform(
    user: CreateUserDto,
    roleName: RoleEnum,
    platformName: string,
    manager?: EntityManager,
  ) {
    const roleRepo = manager
      ? manager.getRepository(RoleEntity)
      : this.roleRepository;
    const userRepo = manager
      ? manager.getRepository(UserEntity)
      : this.userRepository;

    const role = await roleRepo.findOne({
      where: { name: roleName },
      relations: { allowedPlatforms: true },
    });
    if (!role) throw new Error(`Role ${roleName} not found`);

    let userEntity = await userRepo.findOneBy({ identifier: user.identifier });
    if (!userEntity) {
      userEntity = userRepo.create({
        ...user,
        role: role,
      });
      userEntity = await userRepo.save(userEntity);
    } else {
      userEntity.role = role;
      await userRepo.save(userEntity);
    }

    return userEntity;
  }

  async findUserByIdentifier(identifier: string) {
    return await this.userRepository.findOne({
      where: { identifier: identifier },
      relations: { role: { allowedPlatforms: true } },
    });
  }

  async findUserById(id: string) {
    return await this.userRepository.findOne({
      where: { id: id },
      relations: {
        role: { allowedPlatforms: true },
        profile: true,
        businessProfile: true,
      },
    });
  }

  async findUserByIdWithProfileAndCompany(id: string) {
    return await this.userRepository.findOne({
      where: { id: id },
      relations: {
        role: { allowedPlatforms: true },
        profile: true,
        businessProfile: { company: true },
      },
    });
  }

  async findUserByIdWithChangeRequests(id: string) {
    return await this.userRepository.findOne({
      where: { id: id },
      relations: {
        role: { allowedPlatforms: true },
        profile: true,
        businessProfile: { changeRequests: true },
      },
      order: { businessProfile: { changeRequests: { createdDate: 'ASC' } } },
    });
  }

  // async findUserByIdWithRejectionReason(id: string) {
  //   return await this.userRepository.findOne({
  //     where: { id: id },
  //     relations: {
  //       role: { allowedPlatforms: true },
  //       profile: true,
  //       businessProfile: true,
  //     },
  //   });
  // }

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
      relations: { role: { allowedPlatforms: true } },
    });
  }

  async getUserByIdentifierAndPlatform(
    identifier: string,
    platform: PlatformEnum,
  ): Promise<UserEntity | null> {
    return await this.userRepository.findOne({
      where: {
        identifier: identifier,
        role: { allowedPlatforms: { name: platform } },
      },
      relations: { role: { allowedPlatforms: true }, otps: true },
    });
  }

  async getUserWithPasswordByIdentifier(
    identifier: string,
    platform: PlatformEnum,
  ): Promise<UserEntity | null> {
    return await this.userRepository
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.role', 'role')
      .leftJoinAndSelect('role.allowedPlatforms', 'platform')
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
    roleName: RoleEnum,
  ) {
    const role = await this.roleRepository.findOneBy({
      name: roleName,
    });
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
      RoleEnum.USER,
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
      RoleEnum.ADMIN,
      limit,
      offset,
      nameSearchString,
      emailSearchString,
      phoneSearchString,
    );
  }

  private async getUsersByRole(
    role: RoleEnum,
    limit: number,
    offset: number,
    nameSearchString?: string,
    emailSearchString?: string,
    phoneSearchString?: string,
  ) {
    const [items, total] = await this.userRepository.findAndCount({
      where: {
        role: { name: role },
      },
      skip: (offset - 1) * limit,
      take: limit,
      relations: { role: true, profile: true, businessProfile: true },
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

  toUserResponse(user: UserEntity, platformName: PlatformEnum) {
    const hasAccess = user.role?.allowedPlatforms?.some(
      (p) => p.name === platformName,
    );

    if (!hasAccess) {
      throw new HttpException(
        `User does not have access to platform ${platformName}`,
        HttpStatus.FORBIDDEN,
      );
    }

    const userResponse = new UserResponseDto();
    userResponse.id = user.id;
    userResponse.name =
      user.profile?.name ??
      user.businessProfile?.name ??
      user.businessProfile?.changeRequests?.[0]?.snapshot?.name;
    userResponse.identifier = user.identifier;
    userResponse.email = isEmail(user.identifier) ? user.identifier : null;
    userResponse.phone = isPhoneNumber(user.identifier)
      ? user.identifier
      : null;
    userResponse.role = user.role?.name as RoleEnum;
    userResponse.platform = platformName;
    userResponse.b2bProfileStatus = user.businessProfile?.status || null;
    // refresh heroku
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

  async getAgentsOfUser(userId: string, queryParams: AgentQueryParamDto) {
    const { limit, offset, searchString, status } = queryParams;

    const baseWhere: FindOptionsWhere<UserEntity> = {
      createdBy: { id: userId },
      isActive: status && status === AgentStatus.ACTIVE,
    };
    let whereCondition: any = baseWhere;

    if (searchString) {
      whereCondition = [
        { ...baseWhere, identifier: ILike(`%${searchString}%`) },
        { ...baseWhere, businessProfile: { name: ILike(`%${searchString}%`) } },
        {
          ...baseWhere,
          businessProfile: { office: ILike(`%${searchString}%`) },
        },
      ];
    }

    const [items, total] = await this.userRepository.findAndCount({
      where: whereCondition,
      relations: {
        businessProfile: true,
        role: true,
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
