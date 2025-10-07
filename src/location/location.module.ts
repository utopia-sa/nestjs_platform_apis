import { Module } from '@nestjs/common';
import { LocationService } from './location.service';
import { LocationController } from './location.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CountryEntity } from './country.entity';
import { TimezoneEntity } from './timezone.entity';
import { StateEntity } from './state.entity';
import { CityEntity } from './city.entity';

@Module({
  providers: [LocationService],
  controllers: [LocationController],
  imports: [
    TypeOrmModule.forFeature([
      CountryEntity,
      StateEntity,
      CityEntity,
      TimezoneEntity,
    ]),
  ],
  exports: [LocationService],
})
export class LocationModule {}
