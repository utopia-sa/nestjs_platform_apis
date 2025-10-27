import { Module } from '@nestjs/common';
import { UploadAssetsService } from './upload-assets.service';
import { UploadAssetsController } from './upload-assets.controller';

import { AssetEntity } from './assets.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '../config/config.module';
import { ImageKitAssetProvider } from './providers/image-kit/image-kit.provider';

@Module({
  imports: [ConfigModule, TypeOrmModule.forFeature([AssetEntity])],
  providers: [UploadAssetsService, ImageKitAssetProvider],
  controllers: [UploadAssetsController],
})
export class UploadAssetsModule {}

//   cloud_name: 'dqb3ka5lb',
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
