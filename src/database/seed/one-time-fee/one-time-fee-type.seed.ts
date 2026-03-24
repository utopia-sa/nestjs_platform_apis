import { DataSource } from 'typeorm';
import { oneTimeFeeTypeSeed } from './one-time-type-obj';
import { OneTimeFeeTypeEntity } from '../../../institute-branch-fee/oneTime/entity/one-time-fee-type.entity';

export async function loadOneTimeFeeTypes(dataSource: DataSource) {
  const oneTimeFeeTypeRepo = dataSource.getRepository(OneTimeFeeTypeEntity);

  const oneTimeFeeTypeCount = await oneTimeFeeTypeRepo.count();

  if (oneTimeFeeTypeCount > 0) {
    return;
  }

  const oneTimeFeeTypeEntities = oneTimeFeeTypeRepo.create(oneTimeFeeTypeSeed);

  await oneTimeFeeTypeRepo.save(oneTimeFeeTypeEntities);
}
