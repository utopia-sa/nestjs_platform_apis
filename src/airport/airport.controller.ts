import { Body, Controller, Post } from '@nestjs/common';

import { AirportEntity } from './airport.entity';

import { CreateAirportDto } from './dto/create-air-port.dto';
import { AirportService } from './airport.service';

@Controller('airport')
export class AirportController {
  constructor(private readonly airportService: AirportService) {}

  @Post()
  async create(@Body() dto: CreateAirportDto): Promise<AirportEntity> {
    return this.airportService.create(dto);
  }
}
