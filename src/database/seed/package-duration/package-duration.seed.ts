import { DataSource } from 'typeorm';
import { PackageDurationEntity } from '../../../package/entities/package-duration.entity';
import { packageDurationSeedData } from './package-duration-object-date';

export const seedPackageDuration = async (dataSource: DataSource) => {
  const repo = dataSource.getRepository(PackageDurationEntity);

  // Optional: Remove this line if you don't want to clear table before seeding
  const durationCount = await repo.count();

  if (durationCount > 0) {
    console.log(`Duration Already Exist`);
    return;
  }

  for (const data of packageDurationSeedData) {
    await repo.save(repo.create(data));
  }
};
