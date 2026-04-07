import { EntityManager } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';

export interface UserStrategy {
  createUserWithPlatform(user: CreateUserDto, manager?: EntityManager);
}
