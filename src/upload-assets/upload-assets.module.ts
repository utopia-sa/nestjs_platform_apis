import { Module } from '@nestjs/common';
import { UploadAssetsService } from './upload-assets.service';
import { UploadAssetsController } from './upload-assets.controller';

import { AssetEntity } from './assets.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '../config/config.module';
import { ImageKitAssetProvider } from './providers/image-kit/image-kit.provider';
import { AssetTypeEntity } from './asset-type.entity';

import { STORAGE_PROVIDER } from './upload-assets.service';

@Module({
  imports: [
    ConfigModule,
    TypeOrmModule.forFeature([AssetEntity, AssetTypeEntity]),
  ],
  providers: [
    UploadAssetsService,
    {
      provide: STORAGE_PROVIDER,
      useClass: ImageKitAssetProvider,
    },
  ],
  controllers: [UploadAssetsController],
  exports: [UploadAssetsService],
})
export class UploadAssetsModule {}

//   cloud_name: 'dqb3ka5lb',
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
