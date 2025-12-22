import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';

import { AirportEntity } from './airport.entity';

import { CreateAirportDto } from './dto/create-air-port.dto';
import { AirportService } from './airport.service';
import { ApiQuery } from '@nestjs/swagger';

@Controller('airport')
export class AirportController {
  constructor(private readonly airportService: AirportService) {}

  @Post()
  async create(@Body() dto: CreateAirportDto): Promise<AirportEntity> {
    return this.airportService.create(dto);
  }

  @Get()
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'searchString', required: false, example: 'Canada' })
  async getAll(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('searchString') searchString?: string,
  ) {
    return this.airportService.findAll(limit, offset, searchString);
  }
}
