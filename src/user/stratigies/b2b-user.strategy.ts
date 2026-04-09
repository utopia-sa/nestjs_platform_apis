import { Injectable } from '@nestjs/common';
import { UserStrategy } from '../user-strategy.interface';
import { CreateUserDto } from '../dto/create-user.dto';
import { EntityManager, Repository } from 'typeorm';
import { UserRoleEntity } from '../entities/user-role.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { PlatformEntity } from '../entities/platform.entity';
import { UserEntity } from '../entities/user.entity';
import { PlatformEnum } from 'src/auth/platform.enum';
import { B2C_ROLES, B2B_ROLES } from '../role.enum';
import { ProfileStatusEnum } from 'src/profile/b2b/profile-status.enum';

import { UserPlatformEntity } from '../entities/user-platform.entity';

@Injectable()
export class B2BUserStrategy implements UserStrategy {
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
      name: B2B_ROLES.AGENT,
      platform: PlatformEnum.B2B,
    });
    if (!role) throw new Error(`Role ${B2B_ROLES.AGENT} not found`);

    const platform = await platformRepo.findOneBy({
      name: PlatformEnum.B2B,
    });
    if (!platform) throw new Error(`Platform ${PlatformEnum.B2B} not found`);

    let userEntity = await userRepo.findOneBy({ identifier: user.identifier });

    if (!userEntity) {
      userEntity = userRepo.create(user);
      userEntity = await userRepo.save(userEntity);
    }

    const userPlatform = userPlatformRepo.create({
      user: userEntity,
      platform: platform!,
      role: role!,
      isActive: false,
      b2bProfileStatus: ProfileStatusEnum.Init,
    });

    await userPlatformRepo.save(userPlatform);

    return userEntity;
  }
}
