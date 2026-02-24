import { AccommodationTypeEntity } from '../../../../accommodation/sub-entities/accommodation-type.entity';
import { DataSource } from 'typeorm';
import { accommodationTypeDataSeed } from './accommodation-type-object-seed';

export async function seedAccommodationTypes(dataSource: DataSource) {
  const accommodationTypeRepo = dataSource.getRepository(
    AccommodationTypeEntity,
  );

  const accommodationTypeCount = await accommodationTypeRepo.count();

  if (accommodationTypeCount > 0) {
    return;
  }

  await accommodationTypeRepo.save(accommodationTypeDataSeed);
}
