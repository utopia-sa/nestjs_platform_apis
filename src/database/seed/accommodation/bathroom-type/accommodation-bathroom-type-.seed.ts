import { AccommodationBathroomTypeEntity } from '../../../../accommodation/sub-entities/accommodation-bathroom-type.entity';

import { DataSource } from 'typeorm';
import { accommodationBathroomTypeDataSeed } from './accommodation-bathroom-type-data-seed';

export async function seedAccommodationBathroomTypes(dataSource: DataSource) {
  const accommodationBathroomTypeRepo = dataSource.getRepository(
    AccommodationBathroomTypeEntity,
  );

  const count = await accommodationBathroomTypeRepo.count();

  if (count > 0) {
    return;
  }

  await accommodationBathroomTypeRepo.save(accommodationBathroomTypeDataSeed);
}
