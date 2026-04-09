import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserEntity } from './entities/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserController } from './user.controller';
import { RoleEntity } from './entities/role.entity';
import { PlatformEntity } from './entities/platform.entity';
import { B2CUserStrategy } from './stratigies/b2c-user.strategy';
import { B2BUserStrategy } from './stratigies/b2b-user.strategy';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity, RoleEntity, PlatformEntity]),
  ],
  controllers: [UserController],
  providers: [UserService, B2CUserStrategy, B2BUserStrategy],
  exports: [UserService],
})
export class UserModule {}
