import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v2 as cloudinary } from 'cloudinary';

import * as fs from 'fs';
import { AssetEntity } from './assets.entity';
import { CloudinaryAsset } from './I-cloudinary';

@Injectable()
export class UploadAssetsService {
  constructor(
    @InjectRepository(AssetEntity)
    private readonly assetRepo: Repository<AssetEntity>,
  ) {}

  async upload(file: Express.Multer.File) {
    const res = await cloudinary.uploader.upload(file.path, {
      folder: 'Utopia/icons',
      overwrite: false,
      resource_type: 'image',
    });

    fs.unlinkSync(file.path); // remove local file

    const asset = this.assetRepo.create({
      publicId: res.public_id,
      folder: res.asset_folder,
      format: res.format,
      version: res.version,
      url: res.url,
      secureUrl: res.secure_url,
      displayName: res.display_name,
    });

    return this.assetRepo.save(asset);
  }

  async findAll() {
    return this.assetRepo.find();
  }

  async findOne(id: string) {
    return this.assetRepo.findOne({ where: { id } });
  }

  async update(id: string, file: Express.Multer.File) {
    const asset = await this.findOne(id);
    if (!asset) throw new Error('Asset not found');

    const res = await cloudinary.uploader.upload(file.path, {
      public_id: asset.publicId, // overwrite existing
      overwrite: true,
      invalidate: true,
      resource_type: 'image',
    });

    fs.unlinkSync(file.path);

    Object.assign(asset, {
      format: res.format,
      version: res.version,
      url: res.url,
      secureUrl: res.secure_url,
      updatedAt: new Date(),
    });

    return this.assetRepo.save(asset);
  }

  async remove(id: string) {
    const asset = await this.findOne(id);
    if (!asset) throw new Error('Asset not found');

    await cloudinary.uploader.destroy(asset.publicId);
    return this.assetRepo.remove(asset);
  }

  async syncCloudinarySystemFiles() {
    const cloudinaryAssets: CloudinaryAsset[] =
      await this.fetchCloudinarySystemAssets();
    // console.log(cloudinaryAssets);
    const dbAssets = await this.fetchDbAssets();
    // console.log(dbAssets);

    const { toInsert, toUpdate, toDelete } = this.diffAssets(
      cloudinaryAssets,
      dbAssets,
    );

    await this.performBatchDbSync(toInsert, toUpdate, toDelete);

    return {
      inserted: toInsert.length,
      updated: toUpdate.length,
      deleted: toDelete.length,
    };
  }

  private async fetchCloudinarySystemAssets() {
    const folderName: string = '';
    const resources = await cloudinary.api.resources({
      prefix: folderName,
      max_results: 500,
    }); // add pagination if needed
    return resources.resources;
  }

  private async fetchDbAssets(): Promise<AssetEntity[]> {
    return this.assetRepo.find();
  }

  private diffAssets(
    cloudinaryAssets: CloudinaryAsset[],
    dbAssets: Array<AssetEntity>,
  ): {
    toInsert: AssetEntity[];
    toUpdate: AssetEntity[];
    toDelete: AssetEntity[];
  } {
    // const cloudinaryMap = new Map(
    //   cloudinaryAssets.map((a) => [a.public_id, a]),
    // );
    // console.log('Hi In DIFF');
    // console.log(cloudinaryAssets);
    const dbMap = new Map(dbAssets.map((a) => [a.publicId, a]));

    const toInsert: AssetEntity[] = [];
    const toUpdate: AssetEntity[] = [];
    const toDelete: AssetEntity[] = [];

    // Identify additions and updates
    for (const cloudinaryAsset of cloudinaryAssets) {
      const dbAsset = dbMap.get(cloudinaryAsset.public_id);
      if (!dbAsset) {
        // console.log('Hi In Insertion Desition');
        // Not in DB: insert
        toInsert.push(
          this.assetRepo.create({
            publicId: cloudinaryAsset.public_id,
            folder: cloudinaryAsset.asset_folder,
            format: cloudinaryAsset.format,
            version: cloudinaryAsset.version,
            url: cloudinaryAsset.url,
            secureUrl: cloudinaryAsset.secure_url,
            displayName: cloudinaryAsset.display_name,
          }),
        );
      } else {
        // In both: check for modifications
        let modified = false;
        // Compare only the fields you care about syncing:
        if (dbAsset.folder !== cloudinaryAsset.asset_folder) {
          // console.log('Hi In First Else');
          dbAsset.folder = cloudinaryAsset.asset_folder;
          modified = true;
        }
        if (dbAsset.format !== cloudinaryAsset.format) {
          // console.log('Hi In Sec Else');
          dbAsset.format = cloudinaryAsset.format;
          modified = true;
        }
        if (dbAsset.version !== cloudinaryAsset.version) {
          // console.log('Hi In Third Else');
          dbAsset.version = cloudinaryAsset.version;
          modified = true;
        }
        if (dbAsset.url !== cloudinaryAsset.url) {
          // console.log('Hi In Fourth Else');
          dbAsset.url = cloudinaryAsset.url;
          modified = true;
        }
        if (dbAsset.secureUrl !== cloudinaryAsset.secure_url) {
          // console.log('Hi In Fifth Else');
          dbAsset.secureUrl = cloudinaryAsset.secure_url;
          modified = true;
        }
        // ...add more field checks if necessary...

        if (modified) {
          // console.log('Hi In Six Else');
          toUpdate.push(dbAsset);
        }
        // Remove from dbMap to only leave DB assets not found on Cloudinary

        dbMap.delete(cloudinaryAsset.public_id);
        // console.log('7th Diff');
      }
    }

    // Assets remaining in dbMap do not exist in Cloudinary: delete them
    for (const dbAsset of dbMap.values()) {
      // console.log('8th Diff');
      toDelete.push(dbAsset);
      // console.log('9th Diff');
    }
    // console.log('END Diff');
    return { toInsert, toUpdate, toDelete };
  }

  private async performBatchDbSync(
    toInsert: AssetEntity[],
    toUpdate: AssetEntity[],
    toDelete: AssetEntity[],
  ) {
    if (toInsert.length) await this.assetRepo.save(toInsert);
    if (toUpdate.length) await this.assetRepo.save(toUpdate);
    if (toDelete.length)
      await this.assetRepo.softDelete(toDelete.map((asset) => asset.id));
  }
}
