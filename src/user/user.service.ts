import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserEntity } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { CreateProfileDto } from '../profile/dto/create-profile.dto';
import * as bcrypt from 'bcrypt';
import { UserResponseDto } from './dto/response/user-response.dto';
import { PendingUserEntity } from './pending-user.entity';
import { PendingUserDto } from './dto/create-pending-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,

    @InjectRepository(PendingUserEntity)
    private pendingUserRepository: Repository<PendingUserEntity>,
  ) {}

  async createUser(user: CreateUserDto, profile: CreateProfileDto) {
    const userEntity = this.userRepository.create({
      ...user,
      profile: { ...profile },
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
    const EXPIRATION_TIME_MINUTES = 30; // 30 minutes

    const pendingUserEntity = this.pendingUserRepository.create({
      ...pendingUser,
      expiresAt: new Date(Date.now() + EXPIRATION_TIME_MINUTES * 60 * 1000),
    });

    return await this.pendingUserRepository.save(pendingUserEntity);
  }

  updatePasswordResetRequestVerification(verification: boolean) {}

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

  async findPendingUserByEmailOrPhone(email?: string, phone?: string) {
    return await this.pendingUserRepository.findOne({
      where: [{ identifier: email }, { identifier: phone }],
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

  async expandExpiration(pendingUser: PendingUserEntity) {
    const EXPIRATION_TIME_MINUTES = 30;
    return await this.pendingUserRepository.update(
      { id: pendingUser.id },
      { expiresAt: new Date(Date.now() + EXPIRATION_TIME_MINUTES * 60 * 1000) },
    );
  }

  async makePendingUserVerified(pendingUser: PendingUserEntity) {
    // console.log('Hi');
    await this.pendingUserRepository.update(
      { id: pendingUser.id },
      { isVerified: true },
    );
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

  async getUserWithPasswordByEmailOrPhone(
    identifier: string,
  ): Promise<UserEntity | null> {
    return await this.userRepository.findOne({
      select: {
        id: true,
        identifier: true,
        password: true,
        role: true,
        profile: true,
      },
      where: [{ identifier: identifier }],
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
}
