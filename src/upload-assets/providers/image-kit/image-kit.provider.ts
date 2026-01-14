import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

import ImageKit from 'imagekit';
import { IAssetProvider } from '../I-asset-provider';
import IKResponse from 'imagekit/dist/libs/interfaces/IKResponse';
import { UploadResponse } from 'imagekit/dist/libs/interfaces';
import { AssetEntity } from 'src/upload-assets/assets.entity';
import { ConfigService } from 'src/config/config.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LexoRank } from '@dalet-oss/lexorank';

@Injectable()
export class ImageKitAssetProvider implements IAssetProvider {
  private imageKit: ImageKit;

  constructor(
    private config: ConfigService,
    @InjectRepository(AssetEntity)
    private readonly assetRepo: Repository<AssetEntity>,
  ) {
    this.imageKit = new ImageKit({
      publicKey: config.imageKit.publicKey,
      privateKey: config.imageKit.privateKey,
      urlEndpoint: config.imageKit.urlEndpoint,
    });
  }

  async main(
    file: Express.Multer.File,
    folderPath: string,
    userId: string,
    typeId: string,
    lastSortableKey: string,
  ) {
    const uploadedFile = await this.upload(file, folderPath);
    const assetEntity = this.mapResponseToAssetEntity(
      uploadedFile,
      userId,
      typeId,
      lastSortableKey,
    );
    return assetEntity;
  }

  async mainMultiple(
    files: Express.Multer.File[],
    paths: Map<string, string>,
    userId: string,
    typeId: string,
    lastSortableKey: string,
  ) {
    // const uploadResult: IKResponse<UploadResponse>[] = [];
    // for (const file of files) {
    //   const folderPath = paths.get(file.originalname);
    //   if (!folderPath) {
    //     continue;
    //   }
    //   const uploadedFile = await this.upload(file, folderPath);
    //   uploadResult.push(uploadedFile);
    //   // console.log(uploadedFile);
    // }
    const uploadResults = await Promise.all(
      files.map(async (file) => {
        const folderPath = paths.get(file.originalname);
        console.log(folderPath);
        if (folderPath) {
          const uploadedFile = await this.upload(file, folderPath);
          console.log(uploadedFile);
          return this.mapResponseToAssetEntity(
            uploadedFile,
            userId,
            typeId,
            lastSortableKey,
          );
        } else {
          return;
        }
      }),
    );
    // console.log(uploadResults);
    return uploadResults; // Array of AssetEntity
  }

  async upload(
    file: Express.Multer.File,
    folderPath: string,
  ): Promise<IKResponse<UploadResponse>> {
    console.log(folderPath);

    const cleanFolderPath =
      this.config.app.nodeEnv + '/' + folderPath.replace(/\s+/g, '_');

    console.log(cleanFolderPath);

    const uploadOptions = {
      file: file.buffer.toString('base64'),
      fileName: file.originalname,
      folder: cleanFolderPath,
    };

    try {
      const uploadedFile = await this.imageKit.upload(uploadOptions);
      // console.log(uploadedFile);
      return uploadedFile;
    } catch (error) {
      console.log('folderPath:', folderPath);
      console.log(error);
      throw new HttpException(
        `File Can't Be Uploaded ${error}`,
        HttpStatus.CONFLICT,
      );
    }
  }

  mapResponseToAssetEntity(
    imageKitResponse: IKResponse<UploadResponse>,
    userId: string,
    typeId: string,
    lastSortableKey: string,
  ): AssetEntity {
    //     const sortedImages: AssetEntity[] = [];
    // for (const uploadedImage of uploadedImages) {
    //   lastSortableKey = LexoRank.parse(lastSortableKey).genNext().toString();
    //   if (uploadedImage) {
    //     sortedImages.push({ ...uploadedImage, sortableKey: lastSortableKey });
    //   }
    // }
    const nextSortableKey = LexoRank.parse(lastSortableKey)
      .genNext()
      .toString();
    return this.assetRepo.create({
      providerIdentifier: imageKitResponse.fileId,
      name: imageKitResponse.name,
      size: imageKitResponse.size.toString(),
      filePath: imageKitResponse.filePath,
      url: imageKitResponse.url,
      fileType: imageKitResponse.fileType,
      user: { id: userId },
      type: { id: typeId },
      sortableKey: nextSortableKey,
    });
  }
}

// import { Provider } from '@nestjs/common';
// import ImageKit from 'imagekit';

// export const IMAGEKIT = 'IMAGEKIT';

// export const ImageKitProvider: Provider = {
//   provide: IMAGEKIT,
//   useFactory: () => {
//     return new ImageKit({
//       publicKey: 'public_szkMqPT4sb3iW7UY2qBu6vXRZkc=',
//       privateKey: 'private_NvKDh2Jr0vA1sldluvo5VYqocXA=',
//       urlEndpoint: 'https://ik.imagekit.io/utopiallc',
//     });
//   },
// };
