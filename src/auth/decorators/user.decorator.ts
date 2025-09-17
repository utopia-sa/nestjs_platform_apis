import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { JwtPayload } from '../payload/jwt.payload';

export const User = createParamDecorator(
  (data: keyof JwtPayload | undefined, ctx: ExecutionContext): any => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user as JwtPayload;
    return data ? user?.[data] : user;
  },
);
