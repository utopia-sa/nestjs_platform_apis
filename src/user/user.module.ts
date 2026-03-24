import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserEntity } from './entities/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PendingUserEntity } from './entities/pending-user.entity';
import { UserController } from './user.controller';
import { UserRoleEntity } from './entities/user-role.entity';
import { PlatformEntity } from './entities/platform.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserEntity,
      PendingUserEntity,
      UserRoleEntity,
      PlatformEntity,
    ]),
  ],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
