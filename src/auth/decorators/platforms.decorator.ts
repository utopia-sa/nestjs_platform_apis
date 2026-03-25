import { SetMetadata } from '@nestjs/common';
import { PlatformEnum } from '../platform.enum';

export const PLATFORMS_KEY = 'platforms';
export const Platforms = (...platforms: PlatformEnum[]) =>
  SetMetadata(PLATFORMS_KEY, platforms);
