import { AccommodationBathroomTypeEntity } from 'src/accommodation/sub-entities/accommodation-bathroom-type.entity';

import { DataSource } from 'typeorm';
import { accommodationBathroomTypeDataSeed } from './accommodation-bathroom-type-data-seed';

export async function seedAccommodationBathroomTypes(dataSource: DataSource) {
  const accommodationBathroomTypeRepo = dataSource.getRepository(
    AccommodationBathroomTypeEntity,
  );

  const count = await accommodationBathroomTypeRepo.count();

  if (count > 0) {
    console.log('Accommodation Room Types Already Exist');
    return;
  }

  await accommodationBathroomTypeRepo.save(accommodationBathroomTypeDataSeed);
}
