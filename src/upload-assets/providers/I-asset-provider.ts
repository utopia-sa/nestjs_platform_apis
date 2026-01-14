import { AssetEntity } from '../assets.entity';

export interface IAssetProvider {
  upload(file: Express.Multer.File, folderPath: string): Promise<unknown>;

  mapResponseToAssetEntity(
    uploadResponse: unknown,
    userId: string,
    typeId: string,
    sortableKey: string,
  ): AssetEntity;

  main(
    file: Express.Multer.File,
    folderPath: string,
    userId: string,
    typeId: string,
    sortableKey: string,
  );
  // fetchAssets(options?: any): Promise<any>;
}
