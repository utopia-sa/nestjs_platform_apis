import { AccommodationDietTypeEntity } from 'src/accommodation/sub-entities/accommodation-diet-type.entity';
import { DataSource } from 'typeorm';
import { accommodationDietTypeDataSeed } from './accommodation-diet-type-data-seed';

export async function seedAccommodationDietTypes(dataSource: DataSource) {
  const accommodationDietTypeRepo = dataSource.getRepository(
    AccommodationDietTypeEntity,
  );

  const accommodationDietTypeCount = await accommodationDietTypeRepo.count();

  if (accommodationDietTypeCount > 0) {
    console.log(`Accommodation Diet Type Already Exist`);
    return;
  }

  await accommodationDietTypeRepo.save(accommodationDietTypeDataSeed);
}
