import { PlatformEnum } from 'src/auth/platform.enum';

export enum B2C_ROLES {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export enum B2B_ROLES {
  ADMIN = 'ADMIN',
  AGENT = 'AGENT',
}

// export const ALL_ROLES = Array.from(
//   new Set([...Object.values(B2C_ROLES), ...Object.values(B2B_ROLES)]),
// );

export const PLATFORM_ROLES = {
  [PlatformEnum.B2C]: B2C_ROLES,
  [PlatformEnum.B2B]: B2B_ROLES,
};
