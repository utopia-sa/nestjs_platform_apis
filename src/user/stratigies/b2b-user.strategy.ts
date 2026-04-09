import { Injectable } from '@nestjs/common';
import { UserStrategy } from '../user-strategy.interface';
import { CreateUserDto } from '../dto/create-user.dto';
import { EntityManager, Repository } from 'typeorm';
import { RoleEntity } from '../entities/role.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '../entities/user.entity';
import { RoleEnum } from '../role.enum';

@Injectable()
export class B2BUserStrategy implements UserStrategy {
  constructor(
    @InjectRepository(RoleEntity)
    private roleRepository: Repository<RoleEntity>,

    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
  ) {}

  async createUserWithPlatform(user: CreateUserDto, manager?: EntityManager) {
    const roleRepo = manager
      ? manager.getRepository(RoleEntity)
      : this.roleRepository;
    const userRepo = manager
      ? manager.getRepository(UserEntity)
      : this.userRepository;

    const role = await roleRepo.findOneBy({
      name: RoleEnum.AGENT,
    });
    if (!role) throw new Error(`Role ${RoleEnum.AGENT} not found`);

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
}
