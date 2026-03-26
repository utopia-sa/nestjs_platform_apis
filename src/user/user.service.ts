import { Injectable } from '@nestjs/common';
import { ILike, Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';
import { PlatformEntity } from './entities/platform.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { CreateProfileDto } from '../profile/dto/create-profile.dto';
import { UserResponseDto } from './dto/response/user-response.dto';
import { RoleEnum } from './role.enum';
import { PaginationResponseDto } from '../common/dto/pagination-response.dto';
import { UserRoleEntity } from './entities/user-role.entity';
import { PlatformEnum } from 'src/auth/platform.enum';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,

    @InjectRepository(UserRoleEntity)
    private roleRepository: Repository<UserRoleEntity>,

    @InjectRepository(PlatformEntity)
    private platformRepository: Repository<PlatformEntity>,
  ) {}

  async createUser(
    user: CreateUserDto,
    profile: CreateProfileDto,
    roleName?: RoleEnum,
  ) {
    const role = await this.roleRepository.findOneBy({
      name: roleName || RoleEnum.USER,
    });
    if (!role) throw new Error(`Role ${roleName} not found`);

    const userEntity = this.userRepository.create({
      ...user,
      profile: { ...profile },
      role: role,
    });
    return await this.userRepository.save(userEntity);
  }

  async createActiveUser(
    user: CreateUserDto,
    roleName: RoleEnum = RoleEnum.USER,
    platformNames: string[] = [],
  ) {
    const role = await this.roleRepository.findOneBy({ name: roleName });
    if (!role) throw new Error(`Role ${roleName} not found`);

    const platforms = await this.platformRepository.find({
      where: platformNames.map((name) => ({ name })),
    });

    const userEntity = this.userRepository.create({
      ...user,
      role,
      platforms,
    });
    return await this.userRepository.save(userEntity);
  }

  async findUserByIdentifier(identifier: string) {
    return await this.userRepository.findOne({
      where: { identifier: identifier },
    });
  }

  async findUserById(id: string) {
    return await this.userRepository.findOne({
      where: { id: id },
    });
  }

  async findUserWithOtps(identifier: string) {
    return await this.userRepository.findOne({
      where: {
        identifier: identifier,
      },
      relations: { otps: true },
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

  async getUserWithPlatformsByIdentifier(
    identifier: string,
  ): Promise<UserEntity | null> {
    return await this.userRepository.findOne({
      where: { identifier: identifier },
      relations: { platforms: true },
    });
  }

  async getUserByIdentifierAndPlatform(
    identifier: string,
    platform: PlatformEnum,
  ): Promise<UserEntity | null> {
    return await this.userRepository.findOne({
      where: { identifier: identifier, platforms: { name: platform } },
      relations: { platforms: true, role: true },
    });
  }

  async getUserWithPasswordByIdentifier(
    identifier: string,
  ): Promise<UserEntity | null> {
    return await this.userRepository.findOne({
      select: {
        id: true,
        identifier: true,
        password: true,
        role: true,
        profile: true,
        platforms: true,
      },
      where: { identifier: identifier },
      relations: { profile: true, platforms: true },
    });
  }

  async updateUserPassword(userId: string, password: string) {
    await this.userRepository.update({ id: userId }, { password: password });
  }

  async updateUserRole(userId: string, roleName: RoleEnum) {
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
}
