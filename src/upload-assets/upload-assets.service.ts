import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v2 as cloudinary } from 'cloudinary';
import ImageKit from 'imagekit';
import * as fs from 'fs';
import { AssetEntity } from './assets.entity';

import { UploadOptions } from 'imagekit/dist/libs/interfaces';
import { IMAGEKIT } from './providers/image-kit.provider';

@Injectable()
export class UploadAssetsService {
  constructor(
    @InjectRepository(AssetEntity)
    private readonly assetRepo: Repository<AssetEntity>,
    @Inject(IMAGEKIT) private readonly imageKit: ImageKit,
  ) {}

  async fetchImageKitAssets(options = {}): Promise<any> {
    try {
      const result = await this.imageKit.listFiles({
        // Customize as needed
        skip: 0,
        limit: 100,
        ...options,
      });
      return result;
    } catch (error) {
      throw new Error(`ImageKit fetch failed: ${error.message}`);
    }
  }

  async uploadImageKit(file: Express.Multer.File) {
    const uploadOption: UploadOptions = {
      file: file.path,
      fileName: file.originalname,
      folder: '',
    };
    const upload = await this.imageKit.upload(uploadOption);
    const res = await cloudinary.uploader.upload(file.path, {
      folder: 'Utopia/icons',
      overwrite: false,
      resource_type: 'image',
    });

    fs.unlinkSync(file.path); // remove local file
    const asset = this.assetRepo.create();
    // const asset = this.assetRepo.create({
    //   publicId: res.public_id,
    //   folder: res.asset_folder,
    //   format: res.format,
    //   version: res.version,
    //   url: res.url,
    //   secureUrl: res.secure_url,
    //   displayName: res.display_name,
    // });

    return this.assetRepo.save(asset);
  }
}
