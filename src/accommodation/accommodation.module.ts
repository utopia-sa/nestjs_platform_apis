import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Services
import { AccommodationService } from './services/accommodation.service';
import { AccommodationSubTypeService } from './services/accommodation-sub-type.service';
import { AccommodationFeeService } from './services/accommodation-fee.service';

// Controller
import { AccommodationController } from './accommodation.controller';

// Entities
import { AccommodationEntity } from './accommodation.entity';
import { AccommodationFeeEntity } from './accommodation-fee.entity';
import { AccommodationBathroomTypeEntity } from './sub-entities/accommodation-bathroom-type.entity';
import { AccommodationRoomTypeEntity } from './sub-entities/accommodation-room-type.entity';
import { AccommodationTypeEntity } from './sub-entities/accommodation-type.entity';
import { AccommodationDietTypeEntity } from './sub-entities/accommodation-diet-type.entity';

// External modules
import { IntervalFeeMangerModule } from 'src/interval-fee-manger/interval-fee-manger.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AccommodationEntity,
      AccommodationFeeEntity,
      AccommodationDietTypeEntity,
      AccommodationBathroomTypeEntity,
      AccommodationRoomTypeEntity,
      AccommodationTypeEntity,
    ]),
    IntervalFeeMangerModule,
  ],
  providers: [
    AccommodationService,
    AccommodationSubTypeService,
    AccommodationFeeService,
  ],
  controllers: [AccommodationController],
})
export class AccommodationModule {}
