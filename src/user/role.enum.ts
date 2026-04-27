import { PlatformEnum } from '../auth/platform.enum';

export enum RoleEnum {
  ADMIN = 'Admin',
  USER = 'User',
  AGENT = 'Agent',
  ORGANIZATION_ADMIN = 'OrganizationAdmin',
}

export const ROLE_PLATFORM_ACCESS: Record<RoleEnum, PlatformEnum[]> = {
  [RoleEnum.ADMIN]: [
    PlatformEnum.DASHBOARD,
    PlatformEnum.B2B,
    PlatformEnum.B2C,
  ],
  [RoleEnum.USER]: [PlatformEnum.B2C],
  [RoleEnum.AGENT]: [PlatformEnum.B2B],
  [RoleEnum.ORGANIZATION_ADMIN]: [PlatformEnum.B2B],
};
