import { Module } from '@nestjs/common';
import { AirportController } from './airport.controller';
import { AirportService } from './airport.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AirportEntity } from './airport.entity';
import { CityEntity } from 'src/location/city.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AirportEntity, CityEntity])],
  controllers: [AirportController],
  providers: [AirportService],
})
export class AirportModule {}
