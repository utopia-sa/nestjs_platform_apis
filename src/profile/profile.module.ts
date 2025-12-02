import { Module } from '@nestjs/common';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfileEntity } from './profile.entity';
import { UploadAssetsModule } from 'src/upload-assets/upload-assets.module';

@Module({
  imports: [TypeOrmModule.forFeature([ProfileEntity]), UploadAssetsModule],
  controllers: [ProfileController],
  providers: [ProfileService],
  exports: [ProfileService],
})
export class ProfileModule {}
