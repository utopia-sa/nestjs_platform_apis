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
  const userRepo = dataSource.getRepository(UserEntity);
  const pendingUserRepo = dataSource.getRepository(PendingUserEntity);
  const roleRepo = dataSource.getRepository(UserRoleEntity);
  const platformRepo = dataSource.getRepository(PlatformEntity);

  const userService = new UserService(
    userRepo,
    pendingUserRepo,
    roleRepo,
    platformRepo,
  );

  // Seed Roles if missing (already called in seed.ts, but good to ensure)
  await seedUserRoles(dataSource);

  // 1. Repair existing users
  // const allUsers = await userRepo.find({ relations: { role: true, platforms: true } });
  // const defaultRole = await roleRepo.findOneBy({ name: RoleEnum.USER });
  // const b2cPlatform = await platformRepo.findOneBy({ name: PlatformEnum.B2C });

  // for (const user of allUsers) {
  //   let updated = false;

  //   if (!user.role && defaultRole) {
  //     user.role = defaultRole;
  //     updated = true;
  //   }

  //   if ((!user.platforms || user.platforms.length === 0) && b2cPlatform) {
  //     user.platforms = [b2cPlatform];
  //     updated = true;
  //   }

  //   if (updated) {
  //     await userRepo.save(user);
  //   }
  // }

  // 2. Seed Admin/Moderator only if missing
  const superPass = 'Secret1544$4$';
  const adminIdentifier = 'admin@utopia.sa';
  const modIdentifier = 'moderator@utopia.sa';

  const existingAdmin = await userService.findUserByIdentifier(adminIdentifier);
  if (!existingAdmin) {
    const adminPassword = await hashPassword(superPass);
    const adminUser: CreateUserDto = {
      identifier: adminIdentifier,
      type: UserIdentifierTypeEnum.Email,
      password: adminPassword,
    };
    const adminProfile: CreateProfileDto = {
      name: 'Admin',
      legalName: 'Default Admin',
      email: adminIdentifier,
    };

    await userService.createActiveUser(adminUser, undefined, [
      PlatformEnum.B2C,
    ]);
    const adminEntity = await userService.findUserByIdentifier(adminIdentifier);
    if (adminEntity) {
      await userService.updateUserRole(adminEntity.id, RoleEnum.ADMIN);
      await userRepo.update({ id: adminEntity.id }, { profile: adminProfile });
    }
  }

  const existingMod = await userService.findUserByIdentifier(modIdentifier);
  if (!existingMod) {
    const modPassword = await bcrypt.hash(superPass, 10);
    const modUser: CreateUserDto = {
      identifier: modIdentifier,
      type: UserIdentifierTypeEnum.Email,
      password: modPassword,
    };
    const modProfile: CreateProfileDto = {
      name: 'Default Moderator',
      legalName: 'Default Moderator',
      email: modIdentifier,
    };

    await userService.createActiveUser(modUser, undefined, [PlatformEnum.B2C]);
    const modEntity = await userService.findUserByIdentifier(modIdentifier);
    if (modEntity) {
      await userService.updateUserRole(modEntity.id, RoleEnum.MODERATOR);
      await userRepo.update({ id: modEntity.id }, { profile: modProfile });
    }
  }
}

async function hashPassword(password: string): Promise<string> {
  if (password) {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
  }
  throw new Error('Password cannot be empty');
}
