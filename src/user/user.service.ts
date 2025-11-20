import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserEntity } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { CreateProfileDto } from '../profile/dto/create-profile.dto';
import * as bcrypt from 'bcrypt';
import { UserResponseDto } from './dto/response/user-response.dto';
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
  ) {}

  async createUser(user: CreateUserDto, profile: CreateProfileDto) {
    const userEntity = this.userRepository.create({
      ...user,
      profile: { ...profile },
    });
    return await this.userRepository.save(userEntity);
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return await this.userRepository.findOne({ where: { email: email } });
  }

  async findByPhone(phone: string) {
    return await this.userRepository.findOne({ where: { phone: phone } });
  }

  async findByEmailOrPhone(
    email: string,
    phone: string,
  ): Promise<UserEntity | null> {
    return await this.userRepository.findOne({
      where: [{ email }, { phone }],
    });
  }

  async getUserWithPasswordByEmailOrPhone(
    emailOrPhone: string,
  ): Promise<UserEntity | null> {
    return await this.userRepository.findOne({
      select: {
        id: true,
        email: true,
        password: true,
        role: true,
        phone: true,
        profile: true,
      },
      where: [{ email: emailOrPhone }, { phone: emailOrPhone }],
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
    userResponse.email = user.email;
    userResponse.phone = user.phone;
    userResponse.name = user.profile?.name;
    userResponse.role = user.role;

    return userResponse;
  }
}
