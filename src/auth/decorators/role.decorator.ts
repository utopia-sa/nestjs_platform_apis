import { SetMetadata } from '@nestjs/common';
import { B2C_ROLES, B2B_ROLES, DASHBOARD_ROLES } from '../../user/role.enum';

export const Roles = (...roles: Array<B2C_ROLES | B2B_ROLES | DASHBOARD_ROLES>) => SetMetadata('roles', roles);
