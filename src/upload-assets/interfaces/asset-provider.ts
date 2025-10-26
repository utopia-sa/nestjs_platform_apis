export interface AssetProvider {
  upload(file: Express.Multer.File): Promise<any>;
  fetchAssets(options?: any): Promise<any>;
}
