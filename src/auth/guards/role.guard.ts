import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { B2C_ROLES, B2B_ROLES } from '../../user/role.enum';
import { JwtPayload } from '../payload/jwt.payload';
// import { Role } from './roles.enum';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.getAllAndOverride<
      Array<B2C_ROLES | B2B_ROLES>
    >('roles', [context.getHandler(), context.getClass()]);

    // console.log(roles);

    if (!roles) {
      // public End Point
      return true;
    }

    const request = context.switchToHttp().getRequest();

    const user: JwtPayload = request.user;

    // console.log(user);
    // // console.log(user);
    // // console.log(roles);
    return roles.some((role) => user?.role?.includes(role));
  }
}
