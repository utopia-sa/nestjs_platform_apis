import { PlatformEnum } from '../auth/platform.enum';

export enum RoleEnum {
  ADMIN = 'admin',
  USER = 'user',
  AGENT = 'agent',
  ORGANIZATION_ADMIN = 'organization_admin',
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
