import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FavoriteService } from './favorite.service';
import { FavoriteController } from './favorite.controller';
import { FavoriteEntity } from './favorite.entity';
import { PackageEntity } from '../package/entities/package.entity';
import { UserEntity } from '../user/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([FavoriteEntity, PackageEntity, UserEntity]),
  ],
  controllers: [FavoriteController],
  providers: [FavoriteService],
  exports: [],
})
export class FavoriteModule {}
