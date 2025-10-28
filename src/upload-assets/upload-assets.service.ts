import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { AssetEntity } from './assets.entity';
import { ImageKitAssetProvider } from './providers/image-kit/image-kit.provider';
import { AssetTypeEntity } from './asset-type.entity';
import { AssetPathEnum } from './assets-path.enum';
import { AssetTypeEnum } from './asset-type.enum';

@Injectable()
export class UploadAssetsService {
  constructor(
    @InjectRepository(AssetEntity)
    private readonly assetRepo: Repository<AssetEntity>,
    @InjectRepository(AssetTypeEntity)
    private readonly assetTypeRepo: Repository<AssetTypeEntity>,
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

  async uploadAvatar(file: Express.Multer.File, userId: string) {
    console.log(`Uploading Avatar`);
    const assetTypeRecord = await this.getAssetTypeByName(AssetTypeEnum.AVATAR);
    console.log(assetTypeRecord);
    // this.isAssetTypeNull(assetType);
    if (!assetTypeRecord) {
      throw new HttpException(`Can't Get Asset Type`, HttpStatus.CONFLICT);
    }
    const path = this.generateUserPath(AssetPathEnum.USER_AVATAR, userId);
    return await this.imageKitAssetProvider.main(
      file,
      path,
      assetTypeRecord.id,
      userId,
    );
  }
  async getAssetTypeByName(type: AssetTypeEnum) {
    return await this.assetTypeRepo.findOne({
      where: { name: type },
    });
  }

  async isTypeExist(typeId: string) {
    const typeRecord = await this.assetTypeRepo.count({
      where: { id: typeId },
    });
    return typeRecord == 1 ? true : false;
  }

  isAssetTypeNull(assetType: AssetTypeEntity | null) {
    if (!assetType) {
      throw new HttpException(`Can't Get Asset Type`, HttpStatus.CONFLICT);
    }
  }

  generateUserPath(pathWithPlaceHolder: string, userId: string): string {
    return pathWithPlaceHolder.replace('{userId}', userId);
  }

  //   async upload(file: Express.Multer.File): Promise<unknown> {
  //     return await this.imageKitAssetProvider.upload(file, '');
  //   }
}
