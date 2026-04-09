import * as bcrypt from 'bcrypt';
import { DataSource } from 'typeorm';

import { UserEntity } from '../../../user/entities/user.entity';
import { UserService } from '../../../user/user.service';
import { UserIdentifierTypeEnum } from '../../../user/user-identifier-type.enum';
// import { B2C_ROLES, B2B_ROLES, DASHBOARD_ROLES } from '../../../user/role.enum';
import { RoleEntity } from '../../../user/entities/role.entity';
import { PlatformEntity } from '../../../user/entities/platform.entity';
import { seedUserRoles } from './role.seed';
import { PlatformEnum } from '../../../auth/platform.enum';
import { B2CUserStrategy } from 'src/user/stratigies/b2c-user.strategy';
import { B2BUserStrategy } from 'src/user/stratigies/b2b-user.strategy';
import { RoleEnum } from 'src/user/role.enum';

export async function seedUsers(dataSource: DataSource) {
  const userRepo = dataSource.getRepository(UserEntity);
  const roleRepo = dataSource.getRepository(RoleEntity);
  const platformRepo = dataSource.getRepository(PlatformEntity);

  const b2cUserStrategy = new B2CUserStrategy(roleRepo, userRepo);
  const b2bUserStrategy = new B2BUserStrategy(roleRepo, userRepo);

  const userService = new UserService(
    userRepo,
    roleRepo,
    platformRepo,
    b2cUserStrategy,
    b2bUserStrategy,
  );

  await seedUserRoles(dataSource);

  const superPass = 'Secret1544$4$';
  const hashedSuperPass = await hashPassword(superPass);

  const dashboardAdminIdentifier = 'dashboard@utopia.sa';
  const existingDashboardAdmin =
    await userService.getUserByIdentifierAndPlatform(
      dashboardAdminIdentifier,
      PlatformEnum.DASHBOARD,
    );

  if (!existingDashboardAdmin) {
    await userService.createUserWithPlatform(
      {
        identifier: dashboardAdminIdentifier,
        type: UserIdentifierTypeEnum.Email,
        password: hashedSuperPass,
      },
      RoleEnum.ADMIN,
      PlatformEnum.DASHBOARD,
    );
  }

  // 1. Seed B2C Admin
  const adminIdentifier = 'user@utopia.sa';
  const existingB2CAdmin = await userService.getUserByIdentifierAndPlatform(
    adminIdentifier,
    PlatformEnum.B2C,
  );

  if (!existingB2CAdmin) {
    await userService.createUserWithPlatform(
      {
        identifier: adminIdentifier,
        type: UserIdentifierTypeEnum.Email,
        password: hashedSuperPass,
      },
      RoleEnum.USER,
      PlatformEnum.B2C,
    );
  }

  // 3. Seed B2B Agent
  const b2bAgentIdentifier = 'agent@utopia.sa';
  const existingB2BAgent = await userService.getUserByIdentifierAndPlatform(
    b2bAgentIdentifier,
    PlatformEnum.B2B,
  );

  if (!existingB2BAgent) {
    await userService.createUserWithPlatform(
      {
        identifier: b2bAgentIdentifier,
        type: UserIdentifierTypeEnum.Email,
        password: hashedSuperPass,
      },
      RoleEnum.AGENT,
      PlatformEnum.B2B,
    );
  }
}

async function hashPassword(password: string): Promise<string> {
  if (password) {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
  }
  throw new Error('Password cannot be empty');
}
