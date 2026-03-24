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

// ... existing code for countries seeding ...

export async function seedUsers(dataSource: DataSource) {
  // const authService = new AuthService();
  const userRepo = dataSource.getRepository(UserEntity);
  const pendingUserRepo = dataSource.getRepository(PendingUserEntity);
  const roleRepo = dataSource.getRepository(UserRoleEntity);

  // Seed Roles
  for (const roleName of Object.values(RoleEnum)) {
    const roleExist = await roleRepo.findOneBy({ name: roleName as RoleEnum });
    if (!roleExist) {
      await roleRepo.save(roleRepo.create({ name: roleName as RoleEnum }));
    }
  }

  const usersRecords: UserEntity[] = await userRepo.find();
  const isUsersExist: boolean = usersRecords.length > 0 ? true : false;

  if (isUsersExist) {
    return;
  }

  const userService = new UserService(userRepo, pendingUserRepo, roleRepo);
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
  await userService.createUser(adminUser, adminProfile, RoleEnum.ADMIN);
  await userService.createUser(modUser, modProfile, RoleEnum.MODERATOR);
}

async function hashPassword(password: string): Promise<string> {
  if (password) {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
  }
  throw new Error('Password cannot be empty');
}
