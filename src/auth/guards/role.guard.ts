import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { B2C_ROLES, B2B_ROLES } from '../../user/role.enum';
import { JwtPayload } from '../payload/jwt.payload';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
// import { Role } from './roles.enum';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    const roles = this.reflector.getAllAndOverride<
      Array<B2C_ROLES | B2B_ROLES>
    >('roles', [context.getHandler(), context.getClass()]);

    if (!roles) {
      return true;
    }
    const request = context.switchToHttp().getRequest();
    const user: JwtPayload = request.user;
    // // console.log(user);
    // // console.log(roles);
    return roles.some((role) => user?.role?.includes(role));
  }
}
