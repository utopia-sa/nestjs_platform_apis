import * as bcrypt from 'bcrypt';
import { DataSource } from 'typeorm';

import { CreateProfileDto } from '../../../profile/dto/create-profile.dto';
import { CreateUserDto } from '../../../user/dto/create-user.dto';
import { RoleEnum } from '../../../user/role.enum';
import { UserEntity } from '../../../user/user.entity';
import { UserService } from '../../../user/user.service';
import { PendingUserEntity } from 'src/user/pending-user.entity';
import { UserIdentifierTypeEnum } from 'src/user/user-identifier-type.enum';

// ... existing code for countries seeding ...

export async function seedUsers(dataSource: DataSource) {
  const userRepo = dataSource.getRepository(UserEntity);
  const pendingUserRepo = dataSource.getRepository(PendingUserEntity);
  const usersRecords: UserEntity[] = await userRepo.find();
  const isUsersExist: boolean = usersRecords.length > 0 ? true : false;

  if (isUsersExist) {
    // console.log(`There's Users Already Exist In the Table I Will Exist`);
    return;
  }

  const userService = new UserService(userRepo, pendingUserRepo);
  const superPass = 'Secret1544';
  const adminPassword = await bcrypt.hash(superPass, 10);

  // Admin user
  const adminUser: CreateUserDto = {
    identifier: 'admin@example.com',
    type: UserIdentifierTypeEnum.Email,
    // phone: '1234567890',
    password: adminPassword,
    // role: RoleEnum.ADMIN,
  };

  const adminProfile: CreateProfileDto = {
    name: 'Admin',
    legalName: 'Default Admin',
  };

  // Moderator user
  const modPassword = await bcrypt.hash(superPass, 10);
  const modUser: CreateUserDto = {
    identifier: 'moderator@example.com',
    type: UserIdentifierTypeEnum.Email,
    // phone: '2345678901',
    password: modPassword,
    // role: RoleEnum.MODERATOR,
  };

  const modProfile: CreateProfileDto = {
    name: 'Default Moderator',
    legalName: 'Default Moderator',
  };

  // Seed users
  await userService.createUser(adminUser, adminProfile);
  await userService.createUser(modUser, modProfile);

  // console.log('✅ Seeded admin and moderator users');
}
