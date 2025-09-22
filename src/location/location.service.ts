import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CountryEntity } from './country.entity';
import { Repository } from 'typeorm';

@Injectable()
export class LocationService {
  constructor(
    @InjectRepository(CountryEntity)
    private countryRepository: Repository<CountryEntity>,
  ) {}
  async getCountryRecord(country: string) {
    const countryRecord = await this.countryRepository.findOne({
      where: { name: country },
    });
    if (!countryRecord) {
      throw new HttpException('country Not Founded', HttpStatus.BAD_REQUEST);
    }
    return countryRecord;
  }
}
