import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { AuthService } from '../auth.service';
import { UserEntity } from '../../user/entities/user.entity';
import { PlatformEnum } from '../platform.enum';
// import { AuthService } from '../auth.service';
// import { User } from '../../app/users/users.entity';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super({
      usernameField: 'username',
    });
  }
  async validate(
    username: string,
    password: string,
    platform: PlatformEnum,
  ): Promise<UserEntity> {
    const user = await this.authService.validateUser(
      username,
      password,
      platform,
    );
    if (!user) {
      throw new UnauthorizedException();
    }
    return user;
  }
}
