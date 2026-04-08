export enum B2C_ROLES {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export enum B2B_ROLES {
  ADMIN = 'ADMIN',
  AGENT = 'AGENT',
}

export const ALL_ROLES = Array.from(new Set([...Object.values(B2C_ROLES), ...Object.values(B2B_ROLES)]));

