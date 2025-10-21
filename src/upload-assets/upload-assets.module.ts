import { Module } from '@nestjs/common';
import { UploadAssetsService } from './upload-assets.service';
import { UploadAssetsController } from './upload-assets.controller';
import { CloudinaryProvider } from './cloudnairy.provider';
import { AssetEntity } from './assets.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([AssetEntity])],
  providers: [UploadAssetsService, CloudinaryProvider],
  controllers: [UploadAssetsController],
})
export class UploadAssetsModule {}

//   cloud_name: 'dqb3ka5lb',
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
