import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CountryEntity } from './country.entity';
import { Repository } from 'typeorm';
import { Country, State } from 'country-state-city';
import { CityEntity } from './city.entity';
import { TimezoneEntity } from './timezone.entity';
@Injectable()
export class LocationService {
  constructor(
    @InjectRepository(CountryEntity)
    private countryRepository: Repository<CountryEntity>,
    @InjectRepository(TimezoneEntity)
    private timezoneRepository: Repository<TimezoneEntity>,
    @InjectRepository(CityEntity)
    private cityRepository: Repository<CityEntity>,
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

  async getCountries() {
    const countriesRecords = await this.countryRepository.find();

    if (countriesRecords.length > 0) {
      return countriesRecords;
    }

    const countries = Country.getAllCountries();

    const countriesEntities: CountryEntity[] = [];
    for (const c of countries) {
      let timezoneEntities;
      if (c.timezones) {
        const timezonesMap = c.timezones.map((tz: any) => ({
          zoneName: tz.zoneName,
          gmtOffset: tz.gmtOffset,
          gmtOffsetName: tz.gmtOffsetName,
          abbreviation: tz.abbreviation,
          tzName: tz.tzName,
        }));
        //   = timezoneRepo.create(timezones);
        timezoneEntities = this.timezoneRepository.create(timezonesMap);
      }
      const country = this.countryRepository.create({
        name: c.name,
        nameLowerCase: c.name.toLowerCase(),
        isoCode: c.isoCode,
        flag: c.flag,
        phoneCode: c.phonecode.includes('and')
          ? c.phonecode.split('and')[0].trim()
          : c.phonecode.trim(),
        currency: c.currency,
        latitude: parseFloat(c.latitude),
        longitude: parseFloat(c.longitude),
        timezones: timezoneEntities ? timezoneEntities : undefined,
      });
      countriesEntities.push(country);
    }

    await this.countryRepository.save(countriesEntities);
    // Country.getAllCountries();
  }

  async getStates(countryIso: string) {
    const countryRecord = await this.countryRepository.findOne({
      where: { isoCode: countryIso },
    });

    if (!countryRecord) {
      throw new HttpException('Country Not Founded', HttpStatus.BAD_REQUEST);
    }

    const citiesRecords = await this.cityRepository.find({
      where: { country: { id: countryRecord.id } },
    });

    console.log(citiesRecords);

    if (citiesRecords.length > 0) {
      return citiesRecords;
    }

    const states = State.getStatesOfCountry(countryRecord?.isoCode);

    const stateEntities: CityEntity[] = [];

    for (const state of states) {
      const stateEntity: CityEntity = this.cityRepository.create({
        ...state,
        latitude: state.latitude ?? undefined,
        longitude: state.longitude ?? undefined,
        country: { id: countryRecord.id },
      });

      stateEntities.push(stateEntity);
    }

    return await this.cityRepository.save(stateEntities);
  }

  async getStateRecord(stateName: string) {
    const stateRecord = await this.cityRepository.findOne({
      where: { name: stateName },
    });
    if (!stateRecord) {
      throw new HttpException('city Not Founded', HttpStatus.BAD_REQUEST);
    }
    return stateRecord;
  }
}
