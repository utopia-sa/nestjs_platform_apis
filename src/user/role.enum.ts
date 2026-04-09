import { PlatformEnum } from 'src/auth/platform.enum';

export enum B2C_ROLES {
  USER = 'USER',
  // ADMIN = 'ADMIN',
}

export enum B2B_ROLES {
  AGENT = 'AGENT',
  // ADMIN = 'ADMIN',
}

export enum DASHBOARD_ROLES {
  ADMIN = 'ADMIN',
}

export const PLATFORM_ROLES = {
  [PlatformEnum.B2C]: B2C_ROLES,
  [PlatformEnum.B2B]: B2B_ROLES,
  [PlatformEnum.DASHBOARD]: DASHBOARD_ROLES,
};
