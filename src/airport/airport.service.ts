import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AirportEntity } from './airport.entity';
import { Repository } from 'typeorm';
import { CityEntity } from 'src/location/city.entity';
import { CreateAirportDto } from './dto/create-air-port.dto';

@Injectable()
export class AirportService {
  constructor(
    @InjectRepository(AirportEntity)
    private readonly airportRepo: Repository<AirportEntity>,
    @InjectRepository(CityEntity)
    private readonly cityRepo: Repository<CityEntity>,
  ) {}
  async create(dto: CreateAirportDto): Promise<AirportEntity> {
    // Find the referenced city
    const { cityId } = dto;
    const city = await this.cityRepo.findOne({ where: { id: cityId } });
    if (!city) throw new NotFoundException('City not found');

    const airport = this.airportRepo.create({
      name: dto.name,
      nameAr: dto.nameAr,
      visibility: dto.visibility ?? true,
      city: { id: cityId },
    });
    return this.airportRepo.save(airport);
  }
}
