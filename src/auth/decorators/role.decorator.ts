import { SetMetadata } from '@nestjs/common';
import { RoleEnum } from '../../user/role.enum';

export const Roles = (...roles: Array<RoleEnum>) => SetMetadata('roles', roles);
