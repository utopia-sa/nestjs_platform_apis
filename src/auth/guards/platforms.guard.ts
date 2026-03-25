import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PlatformEnum } from '../platform.enum';
import { PLATFORMS_KEY } from '../decorators/platforms.decorator';
import { JwtPayload } from '../payload/jwt.payload';

@Injectable()
export class PlatformsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPlatforms = this.reflector.getAllAndOverride<PlatformEnum[]>(
      PLATFORMS_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredPlatforms || requiredPlatforms.length === 0) {
      return true;
    }

    const { user }: { user: JwtPayload } = context.switchToHttp().getRequest();

    if (!user || !user.platform) {
      return false;
    }

    return requiredPlatforms.includes(user.platform as PlatformEnum);
  }
}
