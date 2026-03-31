import { HttpException, HttpStatus, Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { AssetEntity } from './assets.entity';
import { AssetTypeEntity } from './asset-type.entity';
import type { IAssetProvider } from './providers/I-asset-provider';
import {
  assetBaseUrl,
  AssetPathEnum,
  placeHolderEnum,
} from './assets-path.enum';
import { AssetTypeEnum } from './asset-type.enum';
import { LexoRank } from '@dalet-oss/lexorank';
export const STORAGE_PROVIDER = 'STORAGE_PROVIDER';

@Injectable()
export class UploadAssetsService {
  constructor(
    @InjectRepository(AssetEntity)
    private readonly assetRepo: Repository<AssetEntity>,
    @InjectRepository(AssetTypeEntity)
    private readonly assetTypeRepo: Repository<AssetTypeEntity>,
    @Inject(STORAGE_PROVIDER) private readonly assetProvider: IAssetProvider,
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
    const assetTypeRecord = await this.getAssetTypeByName(AssetTypeEnum.AVATAR);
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

    return await this.assetProvider.main(
      file,
      path,
      assetTypeRecord.id,
      userId,
      lastSortableKey,
    );
  }

  async uploadCompanyCertificates(file: Express.Multer.File, userId: string) {
    const assetTypeRecord = await this.getAssetTypeByName(
      AssetTypeEnum.COMPANY_CERTIFICATES,
    );
    // this.isAssetTypeNull(assetType);
    if (!assetTypeRecord) {
      throw new HttpException(`Can't Get Asset Type`, HttpStatus.CONFLICT);
    }

    console.log(assetTypeRecord);

    const path = this.renderPathWithPlaceHolder(
      AssetPathEnum.COMPANY_CERTIFICATES,
      placeHolderEnum.COMPANY_ID,
      userId,
    );

    // const lastAsset = await this.assetRepo.findOne({
    //   order: { sortableKey: 'DESC' },
    // });
    const [lastAsset] = await this.assetRepo.find({
      order: { sortableKey: 'DESC' },
      take: 1,
    });
    const lastSortableKey =
      lastAsset?.sortableKey ?? LexoRank.middle().toString();

    return await this.assetProvider.main(
      file,
      path,
      assetTypeRecord.id,
      userId,
      lastSortableKey,
    );
  }

  async uploadInstituteLogo(file: Express.Multer.File, instituteName: string) {
    const assetTypeRecord = await this.getAssetTypeByName(
      AssetTypeEnum.INSTITUTE,
    );
    // this.isAssetTypeNull(assetType);
    if (!assetTypeRecord) {
      throw new HttpException(`Can't Get Asset Type`, HttpStatus.CONFLICT);
    }

    const path = this.renderPathWithPlaceHolder(
      AssetPathEnum.INSTITUTE_LOGO,
      placeHolderEnum.INSTITUTE,
      instituteName,
    );
    const lastAsset = await this.assetRepo.findOne({
      where: {},
      order: { sortableKey: 'DESC' },
    });
    const lastSortableKey =
      lastAsset?.sortableKey ?? LexoRank.middle().toString(); // This is the highest LexoRank key or undefined

    return await this.assetProvider.main(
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
    const assetTypeRecord = await this.getAssetTypeByName(
      AssetTypeEnum.INSTITUTE,
    );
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

    // const path = this.renderPathWithPlaceHolder(
    //   AssetPathEnum.INSTITUTE_LOGO,
    //   placeHolderEnum.INSTITUTE,
    //   instituteName,
    // );
    return await this.assetProvider.mainMultiple(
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
