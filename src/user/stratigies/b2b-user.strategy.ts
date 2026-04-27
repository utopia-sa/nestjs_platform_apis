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

    const role = await roleRepo.findOne({
      where: { name: RoleEnum.ORGANIZATION_ADMIN },
      relations: { allowedPlatforms: true },
    });
    if (!role) throw new Error(`Role ${RoleEnum.ORGANIZATION_ADMIN} not found`);

    let userRecord = await userRepo.findOneBy({ identifier: user.identifier });

    if (!userRecord) {
      userRecord = userRepo.create({
        ...user,
        role: role,
      });
    } else {
      userRecord.role = role;
    }
    return await userRepo.save(userRecord);
  }
}
