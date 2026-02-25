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
  ): Promise<AssetEntity>;

  mainMultiple(
    files: Express.Multer.File[],
    paths: Map<string, string>,
    userId: string,
    typeId: string,
    lastSortableKey: string,
  ): Promise<(AssetEntity | undefined)[]>;
  // fetchAssets(options?: any): Promise<any>;
}
