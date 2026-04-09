import { DataSource } from 'typeorm';
import { ROLE_PLATFORM_ACCESS, RoleEnum } from '../../../user/role.enum';
import { RoleEntity } from '../../../user/entities/role.entity';
import { PlatformEntity } from '../../../user/entities/platform.entity';
import { PlatformEnum } from '../../../auth/platform.enum';
import { seedPlatforms } from './platform.seed';

export async function seedUserRoles(dataSource: DataSource) {
  const roleRepo = dataSource.getRepository(RoleEntity);
  const platformRepo = dataSource.getRepository(PlatformEntity);

  // Ensure platforms exist first
  // await seedPlatforms(dataSource);

  const allPlatforms = await platformRepo.find();

  // Iterate over ROLE_PLATFORM_ACCESS object entries
  for (const [roleName, platforms] of Object.entries(ROLE_PLATFORM_ACCESS)) {
    let role = await roleRepo.findOne({
      where: { name: roleName },
      relations: { allowedPlatforms: true },
    });

    const allowedPlatforms = allPlatforms.filter((p) =>
      (platforms as PlatformEnum[]).includes(p.name as PlatformEnum),
    );

    if (!role) {
      role = roleRepo.create({
        name: roleName,
        allowedPlatforms: allowedPlatforms,
      });
    } else {
      role.allowedPlatforms = allowedPlatforms;
    }
    await roleRepo.save(role);
  }

  // Cleanup: Remove roles that are no longer in ROLE_PLATFORM_ACCESS
  const currentRoleNames = Object.keys(ROLE_PLATFORM_ACCESS);
  const allExistingRoles = await roleRepo.find();
  const rolesToDelete = allExistingRoles.filter(
    (r) => !currentRoleNames.includes(r.name),
  );

  if (rolesToDelete.length > 0) {
    await roleRepo.remove(rolesToDelete);
  }
}
