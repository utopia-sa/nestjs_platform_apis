import * as bcrypt from 'bcrypt';
import { DataSource } from 'typeorm';

import { CreateProfileDto } from '../../../profile/dto/create-profile.dto';
import { CreateUserDto } from '../../../user/dto/create-user.dto';

import { UserEntity } from '../../../user/entities/user.entity';
import { UserService } from '../../../user/user.service';
import { PendingUserEntity } from '../../../user/entities/pending-user.entity';
import { UserIdentifierTypeEnum } from '../../../user/user-identifier-type.enum';
import { RoleEnum } from '../../../user/role.enum';
import { UserRoleEntity } from '../../../user/entities/user-role.entity';
import { PlatformEntity } from '../../../user/entities/platform.entity';
import { seedUserRoles } from './user-role.seed';
import { PlatformEnum } from '../../../auth/platform.enum';

// ... existing code for countries seeding ...

export async function seedUsers(dataSource: DataSource) {
  // const authService = new AuthService();
  const userRepo = dataSource.getRepository(UserEntity);
  const pendingUserRepo = dataSource.getRepository(PendingUserEntity);
  const roleRepo = dataSource.getRepository(UserRoleEntity);
  const platformRepo = dataSource.getRepository(PlatformEntity);

  // Seed Roles
  await seedUserRoles(dataSource);

  const usersRecords: UserEntity[] = await userRepo.find();
  const isUsersExist: boolean = usersRecords.length > 0 ? true : false;

  if (isUsersExist) {
    return;
  }

  const userService = new UserService(
    userRepo,
    pendingUserRepo,
    roleRepo,
    platformRepo,
  );
  const superPass = 'Secret1544$4$';
  const adminPassword = await hashPassword(superPass);

  // Admin user
  const adminUser: CreateUserDto = {
    identifier: 'admin@utopia.sa',
    type: UserIdentifierTypeEnum.Email,
    // phone: '1234567890',
    password: adminPassword,
    // role: RoleEnum.ADMIN,
  };

  const adminProfile: CreateProfileDto = {
    name: 'Admin',
    legalName: 'Default Admin',
    email: adminUser.identifier,
  };

  // Moderator user
  const modPassword = await bcrypt.hash(superPass, 10);
  const modUser: CreateUserDto = {
    identifier: 'moderator@utopia.sa',
    type: UserIdentifierTypeEnum.Email,
    // phone: '2345678901',
    password: modPassword,
    // role: RoleEnum.MODERATOR,
  };

  const modProfile: CreateProfileDto = {
    name: 'Default Moderator',
    legalName: 'Default Moderator',
    email: modUser.identifier,
  };

  // Seed users
  await userService.createActiveUser(adminUser, undefined, [PlatformEnum.B2C]);
  const adminEntity = await userService.findUserByIdentifier(
    adminUser.identifier,
  );
  if (adminEntity) {
    await userService.updateUserRole(adminEntity.id, RoleEnum.ADMIN);
    await dataSource
      .getRepository(UserEntity)
      .update({ id: adminEntity.id }, { profile: adminProfile });
  }

  await userService.createActiveUser(modUser, undefined, [PlatformEnum.B2C]);
  const modEntity = await userService.findUserByIdentifier(modUser.identifier);
  if (modEntity) {
    await userService.updateUserRole(modEntity.id, RoleEnum.MODERATOR);
    await dataSource
      .getRepository(UserEntity)
      .update({ id: modEntity.id }, { profile: modProfile });
  }
}

async function hashPassword(password: string): Promise<string> {
  if (password) {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
  }
  throw new Error('Password cannot be empty');
}
