import { AssetTypeEntity } from '../../../upload-assets/asset-type.entity';
import { AssetTypeEnum } from '../../../upload-assets/asset-type.enum';
import { DataSource, Repository } from 'typeorm';

async function getExistingTypeRecords(
  assetTypeRepo: Repository<AssetTypeEntity>,
) {
  return await assetTypeRepo.find();
}

function getTheNewRecordsThatNotInDb(assets: AssetTypeEntity[]) {
  const dbAssetTypes = assets.map((a) => a.name);

  const enumAssetTypes = Object.values(AssetTypeEnum);
  return enumAssetTypes.filter((type) => !dbAssetTypes.includes(type));
}

async function saveRecords(
  assetRepo: Repository<AssetTypeEntity>,
  missingAssetEnum: AssetTypeEnum[],
) {
  const assetsEntities: AssetTypeEntity[] = [];
  for (const asset of missingAssetEnum) {
    const assetEntity = assetRepo.create({ name: asset });
    assetsEntities.push(assetEntity);
  }
  await assetRepo.save(assetsEntities);
}

export async function seedAssetType(dataSource: DataSource) {
  const assetTypeRepo = dataSource.getRepository(AssetTypeEntity);
  const assetTypeRecords = await getExistingTypeRecords(assetTypeRepo);

  const newRecords = getTheNewRecordsThatNotInDb(assetTypeRecords);

  if (newRecords.length > 0) {
    await saveRecords(assetTypeRepo, newRecords);
  }
}
