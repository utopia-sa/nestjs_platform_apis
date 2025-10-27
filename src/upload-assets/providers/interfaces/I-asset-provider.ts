import { AssetEntity } from '../../../upload-assets/assets.entity';

export interface IAssetProvider {
  upload(file: Express.Multer.File, folderPath: string): Promise<unknown>;
  mapResponseToAssetEntity(
    uploadResponse: unknown,
    userId: string,
    typeId: string,
  ): AssetEntity;
  // fetchAssets(options?: any): Promise<any>;
}
