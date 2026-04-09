import { SetMetadata } from '@nestjs/common';
import { RoleEnum } from '../../user/role.enum';

export const DENY_ROLES_KEY = 'deny_roles';
export const DenyRoles = (...roles: RoleEnum[]) =>
  SetMetadata(DENY_ROLES_KEY, roles);
