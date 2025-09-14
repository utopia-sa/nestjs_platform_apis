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

  async findByUsername(username: string): Promise<UserEntity | null> {
    return await this.userRepository.findOne({ where: { username: username } });
  }

  async getUserWithPasswordByUserName(
    username: string,
  ): Promise<UserEntity | null> {
    return await this.userRepository.findOne({
      select: { password: true, role: true, username: true, id: true },
      where: { username: username },
    });
  }
}
