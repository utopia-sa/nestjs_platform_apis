import { Injectable } from '@nestjs/common';
import { ILike, Repository } from 'typeorm';
import { UserEntity } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { CreateProfileDto } from '../profile/dto/create-profile.dto';
import * as bcrypt from 'bcrypt';
import { UserResponseDto } from './dto/response/user-response.dto';
import { PendingUserEntity } from './pending-user.entity';
import { PendingUserDto } from './dto/create-pending-user.dto';
import { RoleEnum } from './role.enum';
import { PaginationResponseDto } from 'src/utils/dto/pagination-response.dto';
import { PendingAdminDto } from './dto/create-pending-admin.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,

    @InjectRepository(PendingUserEntity)
    private pendingUserRepository: Repository<PendingUserEntity>,
  ) {}

  async createUser(
    user: CreateUserDto,
    profile: CreateProfileDto,
    role?: RoleEnum,
  ) {
    const userEntity = this.userRepository.create({
      ...user,
      profile: { ...profile },
      role: role,
    });
    return await this.userRepository.save(userEntity);
  }

  async createActiveUser(user: CreateUserDto) {
    const userEntity = this.userRepository.create({
      ...user,
    });
    return await this.userRepository.save(userEntity);
  }

  async createPendingUser(pendingUser: PendingUserDto) {
    const pendingUserEntity = this.pendingUserRepository.create({
      ...pendingUser,
    });

    return await this.pendingUserRepository.save(pendingUserEntity);
  }

  async createPendingAdmin(pendingAdmin: PendingAdminDto) {
    console.log(pendingAdmin);
    const pendingUserEntity = this.pendingUserRepository.create({
      ...pendingAdmin,
      inviteToken: { token: pendingAdmin.inviteToken },
    });

    return await this.pendingUserRepository.save(pendingUserEntity);
  }

  async findPendingUser(identifier: string) {
    return await this.pendingUserRepository.findOne({
      where: {
        identifier: identifier,
      },
      withDeleted: true,
    });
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

  async findPendingUserByEmailOrPhone(email?: string, phone?: string) {
    return await this.pendingUserRepository.findOne({
      where: [{ identifier: email }, { identifier: phone }],
      relations: { otps: true },
      withDeleted: true,
    });
  }

  async findPendingUserWithOtps(identifier: string) {
    return await this.pendingUserRepository.findOne({
      where: {
        identifier: identifier,
      },
      relations: { otps: true },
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

  async findPendingUserWithOtpRel(identifier: string) {
    return await this.pendingUserRepository.findOne({
      where: {
        identifier: identifier,
      },
    });
  }

  async removePendingUser(pendingUser: PendingUserEntity) {
    await this.pendingUserRepository.softDelete({ id: pendingUser.id });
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

  async getUserWithPasswordByIdentifier(
    identifier: string,
  ): Promise<UserEntity | null> {
    // this.
    return await this.userRepository.findOne({
      select: {
        id: true,
        identifier: true,
        password: true,
        role: true,
        profile: true,
      },
      where: { identifier: identifier },
      relations: { profile: true },
    });
  }

  comparePassword(plain: string, hashedPassword: string): boolean {
    return bcrypt.compare(plain, hashedPassword);
  }

  toUserResponse(user: UserEntity) {
    // return
    const userResponse = new UserResponseDto();
    userResponse.id = user.id;
    userResponse.email = user.identifier;

    userResponse.name = user.profile?.name;
    userResponse.role = user.role;

    return userResponse;
  }

  async updateUserPassword(userId: string, password: string) {
    await this.userRepository.update({ id: userId }, { password: password });
  }

  async updateUserRole(userId: string, role: RoleEnum) {
    await this.userRepository.update({ id: userId }, { role: role });
  }

  async getStudents(
    limit: number,
    offset: number,
    nameSearchString?: string,
    emailSearchString?: string,
    phoneSearchString?: string,
  ) {
    // const whereClause:
    //   | FindOptionsWhere<UserEntity>
    //   | FindOptionsWhere<UserEntity>[]
    //   | undefined = searchString
    //   ? [
    //       { role: RoleEnum.USER, profile: { name: Like(`%${searchString}%`) } },
    //       {
    //         role: RoleEnum.USER,
    //         profile: { email: Like(`%${searchString}%`) },
    //       },
    //     ]
    //   : { role: RoleEnum.USER };

    const [items, total] = await this.userRepository.findAndCount({
      where: {
        role: RoleEnum.USER,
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

  async getAdmins(
    limit: number,
    offset: number,
    nameSearchString?: string,
    emailSearchString?: string,
    phoneSearchString?: string,
  ) {
    // const whereClause:
    //   | FindOptionsWhere<UserEntity>
    //   | FindOptionsWhere<UserEntity>[]
    //   | undefined = searchString
    //   ? [
    //       { role: RoleEnum.USER, profile: { name: Like(`%${searchString}%`) } },
    //       {
    //         role: RoleEnum.USER,
    //         profile: { email: Like(`%${searchString}%`) },
    //       },
    //     ]
    //   : { role: RoleEnum.USER };

    const [items, total] = await this.userRepository.findAndCount({
      where: {
        role: RoleEnum.ADMIN,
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
