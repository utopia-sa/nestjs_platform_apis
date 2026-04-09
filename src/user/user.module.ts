import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserEntity } from './entities/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserController } from './user.controller';
import { UserRoleEntity } from './entities/user-role.entity';
import { PlatformEntity } from './entities/platform.entity';
import { UserPlatformEntity } from './entities/user-platform.entity';
import { B2CUserStrategy } from './stratigies/b2c-user.strategy';
import { B2BUserStrategy } from './stratigies/b2b-user.strategy';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserEntity,
      UserRoleEntity,
      PlatformEntity,
      UserPlatformEntity,
    ]),
  ],
  controllers: [UserController],
  providers: [UserService, B2CUserStrategy, B2BUserStrategy],
  exports: [UserService],
})
export class UserModule {}
