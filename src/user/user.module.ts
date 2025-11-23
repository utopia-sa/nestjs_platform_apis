import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserEntity } from './user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PendingUserEntity } from './pending-user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity, PendingUserEntity])],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
