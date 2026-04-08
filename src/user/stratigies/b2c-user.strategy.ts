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

@Injectable()
export class B2CUserStrategy implements UserStrategy {
  constructor(
    @InjectRepository(UserRoleEntity)
    private roleRepository: Repository<UserRoleEntity>,

    @InjectRepository(PlatformEntity)
    private platformRepository: Repository<PlatformEntity>,

    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
  ) {}

  async createUserWithPlatform(user: CreateUserDto, manager?: EntityManager) {
    const roleRepo = manager
      ? manager.getRepository(UserRoleEntity)
      : this.roleRepository;
    const platformRepo = manager
      ? manager.getRepository(PlatformEntity)
      : this.platformRepository;
    const userRepo = manager
      ? manager.getRepository(UserEntity)
      : this.userRepository;

    const role = await roleRepo.findOneBy({
      name: B2C_ROLES.USER,
      platform: PlatformEnum.B2C,
    });
    if (!role) throw new Error(`Role ${B2C_ROLES.USER} not found`);

    const platform = await platformRepo.findOneBy({
      name: PlatformEnum.B2C,
    });
    if (!platform) throw new Error(`Platform ${PlatformEnum.B2C} not found`);

    const userEntity = userRepo.create({
      ...user,
      role,
      platform,
      isActive: true,
      b2bProfileStatus: null,
    });
    return await userRepo.save(userEntity);
  }
}
