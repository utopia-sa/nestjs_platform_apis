import { AccommodationDietTypeEntity } from '../../../../accommodation/sub-entities/accommodation-diet-type.entity';
import { DataSource } from 'typeorm';
import { accommodationDietTypeDataSeed } from './accommodation-diet-type-data-seed';

export async function seedAccommodationDietTypes(dataSource: DataSource) {
  const accommodationDietTypeRepo = dataSource.getRepository(
    AccommodationDietTypeEntity,
  );

  const accommodationDietTypeCount = await accommodationDietTypeRepo.count();

  if (accommodationDietTypeCount > 0) {
    return;
  }

  await accommodationDietTypeRepo.save(accommodationDietTypeDataSeed);
}
