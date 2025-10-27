import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { AssetEntity } from './assets.entity';
import { ImageKitAssetProvider } from './providers/image-kit/image-kit.provider';

@Injectable()
export class UploadAssetsService {
  constructor(
    @InjectRepository(AssetEntity)
    private readonly assetRepo: Repository<AssetEntity>,
    private readonly imageKitAssetProvider: ImageKitAssetProvider,
  ) {}

  //   async fetchImageKitAssets(options = {}): Promise<any> {
  //     try {
  //       const result = await this.imageKit.listFiles({
  //         // Customize as needed
  //         skip: 0,
  //         limit: 100,
  //         ...options,
  //       });
  //       return result;
  //     } catch (error) {
  //       throw new Error(`ImageKit fetch failed: ${error.message}`);
  //     }
  //   }

  //   async uploadAvatar(file: Express.Multer.File, userId: string) {
  //     console.log(`Uploading Avatar`);

  //     const uploadedAvatar = await this.uploadFile(file, '');
  //   }

  //   createAssetRecord() {
  //     const AssetEntity = this.assetRepo.create({});
  //   }

  async upload(file: Express.Multer.File): Promise<unknown> {
    return await this.imageKitAssetProvider.upload(file, '');
  }
}
