import { DataSource } from 'typeorm';
import { RoleEnum } from '../../../user/role.enum';
import { UserRoleEntity } from '../../../user/entities/user-role.entity';

export async function seedUserRoles(dataSource: DataSource) {
  const roleRepo = dataSource.getRepository(UserRoleEntity);

  for (const roleName of Object.values(RoleEnum)) {
    const roleExist = await roleRepo.findOneBy({ name: roleName as string });
    if (!roleExist) {
      await roleRepo.save(roleRepo.create({ name: roleName as string }));
    }
  }
}
