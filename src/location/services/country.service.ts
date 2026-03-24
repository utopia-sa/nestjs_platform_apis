import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { ICountry } from 'country-state-city';
import * as i18nCountries from 'i18n-iso-countries';
import arLocale from 'i18n-iso-countries/langs/ar.json';

i18nCountries.registerLocale(arLocale);

import { CountryEntity } from '../entitites/country.entity';
import { PaginationResponseDto } from '../../common/dto/pagination-response.dto';

/**
 * Handles all country-related operations.
 */
@Injectable()
export class CountryService {
  constructor(
    @InjectRepository(CountryEntity)
    private readonly countryRepository: Repository<CountryEntity>,
  ) {}

  async getCountries(
    limit: number,
    offset: number,
    searchString?: string,
    id?: string,
  ) {
    const [items, total] = await this.getAllCountriesRecords(
      limit,
      offset,
      searchString,
      id,
    );
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getAllCountriesRecords(
    limit: number,
    offset: number,
    searchString?: string,
    id?: string,
  ) {
    // console.log
    const where = searchString
      ? [
          { nameLowerCase: ILike(`%${searchString.toLowerCase().trim()}%`) },
          { nameAr: ILike(`%${searchString.trim()}%`) },
        ]
      : {};

    return this.countryRepository.findAndCount({
      take: limit,
      skip: (offset - 1) * limit,
      order: { name: 'ASC', nameAr: 'ASC' },
      where: id ? { id: id } : where,
    });
  }

  createCountryEntities(countries: ICountry[]) {
    return countries.map((c) => {
      const nameAr = i18nCountries.getName(c.isoCode, 'ar') || c.name;
      return this.countryRepository.create({
        name: c.name,
        nameAr,
        nameLowerCase: c.name.toLowerCase(),
        isoCode: c.isoCode,
        flag: c.flag,
        phoneCode: c.phonecode.includes('and')
          ? c.phonecode.split('and')[0].trim()
          : c.phonecode.trim(),
        currency: c.currency,
        latitude: parseFloat(c.latitude),
        longitude: parseFloat(c.longitude),
      });
    });
  }

  async getCountryRecord(countryIso: string) {
    const record = await this.countryRepository.findOne({
      where: { isoCode: countryIso.toUpperCase() },
    });
    if (!record) {
      throw new HttpException('Country Not Found', HttpStatus.BAD_REQUEST);
    }
    return record;
  }

  async getCountryById(countryId: string) {
    const record = await this.countryRepository.findOne({
      where: { id: countryId },
    });
    if (!record) {
      throw new HttpException('Country Not Found', HttpStatus.BAD_REQUEST);
    }
    return record;
  }

  async allowedCountries() {
    return this.countryRepository.find({
      select: {
        id: true,
        name: true,
        nameAr: true,
        isoCode: true,
        flag: true,
        phoneCode: true,
      },
      where: { isAllowed: true },
    });
  }
}
