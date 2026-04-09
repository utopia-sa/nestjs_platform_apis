import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RoleEnum } from '../../user/role.enum';
import { JwtPayload } from '../payload/jwt.payload';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import { DENY_ROLES_KEY } from '../decorators/deny-roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const denyRoles = this.reflector.getAllAndOverride<RoleEnum[]>(
      DENY_ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    const request = context.switchToHttp().getRequest();
    const user: JwtPayload = request.user;

    // 1. Explicitly deny roles for authenticated users
    if (denyRoles && user && denyRoles.includes(user.role)) {
      return false;
    }

    // 2. Allow if endpoint is marked as Public
    if (isPublic) {
      return true;
    }

    const roles = this.reflector.getAllAndOverride<RoleEnum[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);

    // 3. Allow if no specific roles are required
    if (!roles) {
      return true;
    }

    // 4. Check if authenticated user has one of the required roles
    // Use exact match since user.role is now a single RoleEnum
    return roles.includes(user?.role);
  }
}
