import { DataSource, In } from 'typeorm';
import { B2C_ROLES, B2B_ROLES, DASHBOARD_ROLES } from '../../../user/role.enum';
import { UserRoleEntity } from '../../../user/entities/user-role.entity';
import { PlatformEnum } from 'src/auth/platform.enum';

export async function seedUserRoles(dataSource: DataSource) {
  const roleRepo = dataSource.getRepository(UserRoleEntity);

  const exisitngB2bRoles = await roleRepo.find({
    where: { name: In(Object.values(B2B_ROLES)), platform: PlatformEnum.B2B },
  });

  const b2bRolesEntities: UserRoleEntity[] = [];
  for (const roleName of Object.values(B2B_ROLES)) {
    const roleExist = exisitngB2bRoles.find((role) => role.name === roleName);

    b2bRolesEntities.push(
      roleRepo.create({
        ...roleExist,
        platform: PlatformEnum.B2B,
        name: roleName,
      }),
    );
  }

  const exisitngB2cRoles = await roleRepo.find({
    where: { name: In(Object.values(B2C_ROLES)), platform: PlatformEnum.B2C },
  });

  const b2cRolesEntities: UserRoleEntity[] = [];
  for (const roleName of Object.values(B2C_ROLES)) {
    const roleExist = exisitngB2cRoles.find((role) => role.name === roleName);

    b2cRolesEntities.push(
      roleRepo.create({
        ...roleExist,
        platform: PlatformEnum.B2C,
        name: roleName,
      }),
    );
  }

  const exisitngDashboardRoles = await roleRepo.find({
    where: { name: In(Object.values(DASHBOARD_ROLES)), platform: PlatformEnum.DASHBOARD },
  });

  const dashboardRolesEntities: UserRoleEntity[] = [];
  for (const roleName of Object.values(DASHBOARD_ROLES)) {
    const roleExist = exisitngDashboardRoles.find((role) => role.name === roleName);

    dashboardRolesEntities.push(
      roleRepo.create({
        ...roleExist,
        platform: PlatformEnum.DASHBOARD,
        name: roleName,
      }),
    );
  }

  await roleRepo.save([...b2bRolesEntities, ...b2cRolesEntities, ...dashboardRolesEntities]);

  // for (const roleName of Object.values(B2B_ROLES)) {
  //   const roleExist = exisitngB2bRoles.find((role) => role.name === roleName);
  //   if (!roleExist) {
  //     await roleRepo.save(
  //       roleRepo.create({
  //         name: roleName as string,
  //         platform: PlatformEnum.B2B,
  //       }),
  //     );
  //   }
  // }

}
