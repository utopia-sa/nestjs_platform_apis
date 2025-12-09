import { Module } from '@nestjs/common';
import { AccommodationService } from './accommodation.service';
import { AccommodationController } from './accommodation.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccommodationBathroomTypeEntity } from './sub-entities/accommodation-bathroom-type.entity';
import { AccommodationRoomTypeEntity } from './sub-entities/accommodation-room-type.entity';
import { AccommodationTypeEntity } from './sub-entities/accommodation-type.entity';
import { AccommodationEntity } from './accommodation.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AccommodationBathroomTypeEntity,
      AccommodationRoomTypeEntity,
      AccommodationTypeEntity,
      AccommodationEntity,
    ]),
  ],
  providers: [AccommodationService],
  controllers: [AccommodationController],
})
export class AccommodationModule {}
