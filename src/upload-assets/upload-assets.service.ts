import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { AssetEntity } from './assets.entity';
import { ImageKitAssetProvider } from './providers/image-kit/image-kit.provider';
import { AssetTypeEntity } from './asset-type.entity';
import {
  assetBaseUrl,
  AssetPathEnum,
  placeHolderEnum,
} from './assets-path.enum';
import { AssetTypeEnum } from './asset-type.enum';
import { LexoRank } from '@dalet-oss/lexorank';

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
    // console.log(`Uploading Avatar`);
    const assetTypeRecord = await this.getAssetTypeByName(AssetTypeEnum.AVATAR);
    // console.log(assetTypeRecord);
    // this.isAssetTypeNull(assetType);
    if (!assetTypeRecord) {
      throw new HttpException(`Can't Get Asset Type`, HttpStatus.CONFLICT);
    }

    const path = this.renderPathWithPlaceHolder(
      AssetPathEnum.USER_AVATAR,
      placeHolderEnum.USER,
      userId,
    );

    const lastAsset = await this.assetRepo.findOne({
      order: { sortableKey: 'DESC' },
    });
    const lastSortableKey =
      lastAsset?.sortableKey ?? LexoRank.middle().toString();

    return await this.imageKitAssetProvider.main(
      file,
      path,
      assetTypeRecord.id,
      userId,
      lastSortableKey,
    );
  }

  async uploadInstituteLogo(file: Express.Multer.File, instituteName: string) {
    // console.log(`Uploading Avatar`);
    const assetTypeRecord = await this.getAssetTypeByName(
      AssetTypeEnum.INSTITUTE,
    );
    // console.log(assetTypeRecord);
    // this.isAssetTypeNull(assetType);
    if (!assetTypeRecord) {
      throw new HttpException(`Can't Get Asset Type`, HttpStatus.CONFLICT);
    }

    const path = this.renderPathWithPlaceHolder(
      AssetPathEnum.INSTITUTE_LOGO,
      placeHolderEnum.INSTITUTE,
      instituteName,
    );
    // console.log(`Institute Logo Path`, path);
    const lastAsset = await this.assetRepo.findOne({
      where: {},
      order: { sortableKey: 'DESC' },
    });
    const lastSortableKey =
      lastAsset?.sortableKey ?? LexoRank.middle().toString(); // This is the highest LexoRank key or undefined

    return await this.imageKitAssetProvider.main(
      file,
      path,
      assetTypeRecord.id,
      instituteName,
      lastSortableKey,
    );
  }

  async uploadInstituteBranchImages(
    userId: string,
    files: Express.Multer.File[],
    instituteName: string,
    instituteBranchName: string,
    lastSortableKey: string,
  ) {
    // console.log(`Uploading Avatar`);
    const assetTypeRecord = await this.getAssetTypeByName(
      AssetTypeEnum.INSTITUTE,
    );
    // console.log(assetTypeRecord);
    // this.isAssetTypeNull(assetType);
    if (!assetTypeRecord) {
      throw new HttpException(`Can't Get Asset Type`, HttpStatus.CONFLICT);
    }

    const paths = new Map<string, string>();

    files.forEach((file) => {
      const fileNamePart = `${instituteName}/${instituteBranchName}`;

      const uniquePath = this.renderPathWithPlaceHolder(
        AssetPathEnum.INSTITUTE_BRANCH_IMAGES,
        placeHolderEnum.INSTITUTE_BRANCH,
        fileNamePart,
      );
      paths.set(file.originalname, uniquePath); // original filename as key
    });

    console.log(paths);

    // const path = this.renderPathWithPlaceHolder(
    //   AssetPathEnum.INSTITUTE_LOGO,
    //   placeHolderEnum.INSTITUTE,
    //   instituteName,
    // );
    // console.log(`Institute Logo Path`, path);
    return await this.imageKitAssetProvider.mainMultiple(
      files,
      paths,
      userId,
      assetTypeRecord.id,
      lastSortableKey,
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

  renderPathWithPlaceHolder(
    pathWithPlaceHolder: string,
    placeHolder: string,
    value: string,
  ) {
    const whiteValue = value.replace(/\p{White_Space}+/gu, '_');
    return assetBaseUrl + pathWithPlaceHolder.replace(placeHolder, whiteValue);
  }

  //   async upload(file: Express.Multer.File): Promise<unknown> {
  //     return await this.imageKitAssetProvider.upload(file, '');
  //   }
}
