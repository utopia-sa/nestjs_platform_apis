import { Module } from '@nestjs/common';
import { AccommodationService } from './accommodation.service';
import { AccommodationController } from './accommodation.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccommodationBathroomTypeEntity } from './sub-entities/accommodation-bathroom-type.entity';
import { AccommodationRoomTypeEntity } from './sub-entities/accommodation-room-type.entity';
import { AccommodationTypeEntity } from './sub-entities/accommodation-type.entity';
import { AccommodationEntity } from './accommodation.entity';
import { AccommodationDietTypeEntity } from './sub-entities/accommodation-diet-type.entity';
import { AccommodationFeeEntity } from './accommodation-fee.entity';
import { IntervalFeeMangerModule } from 'src/interval-fee-manger/interval-fee-manger.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AccommodationDietTypeEntity,
      AccommodationBathroomTypeEntity,
      AccommodationRoomTypeEntity,
      AccommodationTypeEntity,
      // AccommodationFeeTypeEntity,
      AccommodationFeeEntity,
      AccommodationEntity,
    ]),
    IntervalFeeMangerModule,
  ],
  providers: [AccommodationService],
  controllers: [AccommodationController],
})
export class AccommodationModule {}
