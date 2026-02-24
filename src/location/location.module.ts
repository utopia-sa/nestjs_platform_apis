import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Services
import { LocationService } from './services/location.service';
import { CountryService } from './services/country.service';
import { StateService } from './services/state.service';
import { CityService } from './services/city.service';

// Controller
import { LocationController } from './location.controller';

// Entities
import { CountryEntity } from './country.entity';
import { TimezoneEntity } from './timezone.entity';
import { StateEntity } from './state.entity';
import { CityEntity } from './city.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CountryEntity,
      StateEntity,
      CityEntity,
      TimezoneEntity,
    ]),
  ],
  providers: [LocationService, CountryService, StateService, CityService],
  controllers: [LocationController],
  exports: [LocationService],
})
export class LocationModule {}
