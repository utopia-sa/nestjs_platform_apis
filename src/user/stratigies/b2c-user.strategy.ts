import { Injectable } from '@nestjs/common';
import { UserStrategy } from '../user-strategy.interface';
import { CreateUserDto } from '../dto/create-user.dto';
import { EntityManager, Repository } from 'typeorm';
import { UserRoleEntity } from '../entities/user-role.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { PlatformEntity } from '../entities/platform.entity';
import { UserEntity } from '../entities/user.entity';
import { PlatformEnum } from '../../auth/platform.enum';
import { B2C_ROLES, B2B_ROLES } from '../role.enum';

import { UserPlatformEntity } from '../entities/user-platform.entity';

@Injectable()
export class B2CUserStrategy implements UserStrategy {
  constructor(
    @InjectRepository(UserRoleEntity)
    private roleRepository: Repository<UserRoleEntity>,

    @InjectRepository(PlatformEntity)
    private platformRepository: Repository<PlatformEntity>,

    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,

    @InjectRepository(UserPlatformEntity)
    private userPlatformRepository: Repository<UserPlatformEntity>,
  ) {}

  async createUserWithPlatform(user: CreateUserDto, manager?: EntityManager) {
    const roleRepo = manager ? manager.getRepository(UserRoleEntity) : this.roleRepository;
    const platformRepo = manager ? manager.getRepository(PlatformEntity) : this.platformRepository;
    const userRepo = manager ? manager.getRepository(UserEntity) : this.userRepository;
    const userPlatformRepo = manager ? manager.getRepository(UserPlatformEntity) : this.userPlatformRepository;

    const role = await roleRepo.findOneBy({
      name: B2C_ROLES.USER,
      platform: PlatformEnum.B2C,
    });
    if (!role) throw new Error(`Role ${B2C_ROLES.USER} not found`);

    const platform = await platformRepo.findOneBy({
      name: PlatformEnum.B2C,
    });
    if (!platform) throw new Error(`Platform ${PlatformEnum.B2C} not found`);

    let userEntity = await userRepo.findOneBy({ identifier: user.identifier });

    if (!userEntity) {
      userEntity = userRepo.create(user);
      userEntity = await userRepo.save(userEntity);
    }

    const userPlatform = userPlatformRepo.create({
      user: userEntity,
      platform: platform!,
      role: role!,
      isActive: true,
      b2bProfileStatus: null,
    });

    await userPlatformRepo.save(userPlatform);

    return userEntity;
  }
}
