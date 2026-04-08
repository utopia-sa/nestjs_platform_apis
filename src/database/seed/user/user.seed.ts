import * as bcrypt from 'bcrypt';
import { DataSource } from 'typeorm';

// import { CreateProfileDto } from '../../../profile/dto/create-profile.dto';
import { CreateUserDto } from '../../../user/dto/create-user.dto';

import { UserEntity } from '../../../user/entities/user.entity';
import { UserService } from '../../../user/user.service';
import { UserIdentifierTypeEnum } from '../../../user/user-identifier-type.enum';
import { B2C_ROLES, B2B_ROLES } from '../../../user/role.enum';
import { UserRoleEntity } from '../../../user/entities/user-role.entity';
import { PlatformEntity } from '../../../user/entities/platform.entity';
import { seedUserRoles } from './user-role.seed';
import { PlatformEnum } from '../../../auth/platform.enum';
import { CreateB2CProfileDto } from 'src/profile/b2c/dto/create-b2c-profile.dto';
import { B2CUserStrategy } from 'src/user/stratigies/b2c-user.strategy';
import { B2BUserStrategy } from 'src/user/stratigies/b2b-user.strategy';

// ... existing code for countries seeding ...

export async function seedUsers(dataSource: DataSource) {
  const userRepo = dataSource.getRepository(UserEntity);
  const roleRepo = dataSource.getRepository(UserRoleEntity);
  const platformRepo = dataSource.getRepository(PlatformEntity);

  const b2cUserStrategy = new B2CUserStrategy(roleRepo, platformRepo, userRepo);
  const b2bUserStrategy = new B2BUserStrategy(roleRepo, platformRepo, userRepo);

  const userService = new UserService(
    userRepo,
    roleRepo,
    platformRepo,
    b2cUserStrategy,
    b2bUserStrategy,
  );

  // Seed Roles if missing (already called in seed.ts, but good to ensure)
  await seedUserRoles(dataSource);

  // 1. Repair existing users
  const allUsers = await userRepo.find({
    relations: { role: true, platform: true },
  });
  const defaultRole = await roleRepo.findOneBy({ name: B2C_ROLES.USER });
  const b2cPlatform = await platformRepo.findOneBy({ name: PlatformEnum.B2C });

  for (const user of allUsers) {
    let updated = false;

    if (!user.role && defaultRole) {
      user.role = defaultRole;
      updated = true;
    }

    if (!user.platform && b2cPlatform) {
      user.platform = b2cPlatform;
      updated = true;
    }

    if (updated) {
      await userRepo.save(user);
    }
  }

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
    const adminProfile: CreateB2CProfileDto = {
      name: 'Admin',
      legalName: 'Default Admin',
      email: adminIdentifier,
    };

    await userService.createUserWithPlatform(
      adminUser,
      B2C_ROLES.ADMIN,
      PlatformEnum.B2C,
    );
    const adminEntity = await userService.findUserByIdentifier(adminIdentifier);
    if (adminEntity) {
      await userService.updateUserRole(adminEntity.id, B2C_ROLES.ADMIN);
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
    const modProfile: CreateB2CProfileDto = {
      name: 'Default Moderator',
      legalName: 'Default Moderator',
      email: modIdentifier,
    };

    // await userService.createUserWithPlatform(
    //   modUser,
    //   RoleEnum.MODERATOR,
    //   PlatformEnum.B2C,
    // );
    // const modEntity = await userService.findUserByIdentifier(modIdentifier);
    // if (modEntity) {
    //   await userService.updateUserRole(modEntity.id, RoleEnum.MODERATOR);
    //   await userRepo.update({ id: modEntity.id }, { profile: modProfile });
    // }
  }
}

async function hashPassword(password: string): Promise<string> {
  if (password) {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
  }
  throw new Error('Password cannot be empty');
}
