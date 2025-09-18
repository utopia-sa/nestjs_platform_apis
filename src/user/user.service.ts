import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserEntity } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
  ) {}

  async createUser(user: CreateUserDto) {
    return await this.userRepository.save(user);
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

  async getUserWithPasswordByEmail(email: string): Promise<UserEntity | null> {
    return await this.userRepository.findOne({
      select: {
        id: true,
        email: true,
        password: true,
        name: true,
        role: true,
        phone: true,
      },
      where: { email: email },
    });
  }
}
