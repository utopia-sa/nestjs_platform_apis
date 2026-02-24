import { AccommodationRoomTypeEntity } from '../../../../accommodation/sub-entities/accommodation-room-type.entity';
import { DataSource } from 'typeorm';
import { accommodationRoomTypeDataSeed } from './accommodation-room-type-object-seed';

export async function seedAccommodationRoomTypes(dataSource: DataSource) {
  const accommodationRoomTypeRepo = dataSource.getRepository(
    AccommodationRoomTypeEntity,
  );

  const count = await accommodationRoomTypeRepo.count();

  if (count > 0) {
    return;
  }

  await accommodationRoomTypeRepo.save(accommodationRoomTypeDataSeed);
}
