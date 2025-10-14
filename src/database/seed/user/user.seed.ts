import * as bcrypt from 'bcrypt';
import { DataSource } from 'typeorm';

import { CreateProfileDto } from '../../../profile/dto/create-profile.dto';
import { CreateUserDto } from '../../../user/dto/create-user.dto';
import { RoleEnum } from '../../../user/role.enum';
import { UserEntity } from '../../../user/user.entity';
import { UserService } from '../../../user/user.service';

// ... existing code for countries seeding ...

export async function seedUsers(dataSource: DataSource) {
  const userRepo = dataSource.getRepository(UserEntity);
  const usersRecords: UserEntity[] = await userRepo.find();
  const isUsersExist: boolean = usersRecords.length > 0 ? true : false;

  if (isUsersExist) {
    console.log(`There's Users Already Exist In the Table I Will Exist`);
    return;
  }

  const userService = new UserService(userRepo);
  const superPass = 'Secret1544';
  const adminPassword = await bcrypt.hash(superPass, 10);

  // Admin user
  const adminUser: CreateUserDto = {
    name: 'Default Admin',
    email: 'admin@example.com',
    phone: '1234567890',
    password: adminPassword,
    role: RoleEnum.ADMIN,
  };

  const adminProfile: CreateProfileDto = {
    name: 'Admin',
    legalName: 'Default Admin',
  };

  // Moderator user
  const modPassword = await bcrypt.hash(superPass, 10);
  const modUser: CreateUserDto = {
    name: 'Default Moderator',
    email: 'moderator@example.com',
    phone: '2345678901',
    password: modPassword,
    role: RoleEnum.MODERATOR,
  };

  const modProfile: CreateProfileDto = {
    name: 'Default Moderator',
    legalName: 'Default Moderator',
  };

  // Seed users
  await userService.createUser(adminUser, adminProfile);
  await userService.createUser(modUser, modProfile);

  console.log('✅ Seeded admin and moderator users');
}
