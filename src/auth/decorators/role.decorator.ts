import { SetMetadata } from '@nestjs/common';
import { RoleEnum } from '../../user/role.enum';

export const Roles = (...roles: RoleEnum[]) => SetMetadata('roles', roles);
