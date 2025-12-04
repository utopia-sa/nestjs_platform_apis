import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CountryEntity } from './country.entity';
// import translate from '@iamtraction/google-translate';
import { Repository } from 'typeorm';
import {
  Country,
  State,
  City,
  ICountry,
  IState,
  ICity,
} from 'country-state-city';

import * as i18nCountries from 'i18n-iso-countries';
import arLocale from 'i18n-iso-countries/langs/ar.json';

i18nCountries.registerLocale(arLocale);

import { StateEntity } from './state.entity';
import { TimezoneEntity } from './timezone.entity';
import { CityEntity } from './city.entity';

@Injectable()
export class LocationService {
  constructor(
    @InjectRepository(CountryEntity)
    private countryRepository: Repository<CountryEntity>,
    @InjectRepository(TimezoneEntity)
    private timezoneRepository: Repository<TimezoneEntity>,
    @InjectRepository(StateEntity)
    private stateRepository: Repository<StateEntity>,
    @InjectRepository(CityEntity)
    private cityRepository: Repository<CityEntity>,
  ) {}

  async getCountries(limit: number, offset: number) {
    const countriesRecords = await this.getAllCountriesRecords(limit, offset);

    if (countriesRecords.length > 0) {
      return countriesRecords;
    }

    const countries = Country.getAllCountries();
    // const countriesWithTrans = await getCountries();
    // countriesWithTrans[0].
    const countriesEntities = this.createCountryEntities(countries);
    const savedEntities = await this.countryRepository.save(countriesEntities);
    const result = savedEntities.slice(offset, offset + limit);
    return result;
  }

  async getStates(countryId: string) {
    const countryRecord = await this.countryRepository.findOne({
      where: { id: countryId },
    });

    if (!countryRecord) {
      throw new HttpException('Country Not Founded', HttpStatus.BAD_REQUEST);
    }

    const statesRecords = await this.getStateRecordsOfCountry(countryId);

    if (statesRecords.length > 0) {
      return statesRecords;
    }

    console.log(
      `States Not Exist and i will start load it ${countryRecord.name}`,
    );

    const states = State.getStatesOfCountry(countryRecord?.isoCode);

    const stateEntities: StateEntity[] = this.createStateEntities(
      states,
      countryId,
    );

    return await this.stateRepository.save(stateEntities);
  }

  async getCities(countryId: string, stateId?: string) {
    const countryRecord = await this.countryRepository.findOne({
      where: { id: countryId },
    });

    if (!countryRecord) {
      throw new HttpException('Country Not Founded', HttpStatus.BAD_REQUEST);
    }

    // let citiesRecords: CityEntity[];

    const cityRecords = await this.getCityRecordsByStateOrCountry(
      countryId,
      stateId,
    );
    if (cityRecords.length > 0) {
      return cityRecords;
    }

    // const cities: ICity[] = [];

    // if (!stateId) {
    //   const tempCities = City.getCitiesOfCountry(countryRecord.isoCode);
    //   if (tempCities) {
    //     cities.push(...tempCities);
    //   }
    // }
    let stateRecord: StateEntity | null = null;
    if (stateId) {
      stateRecord = await this.stateRepository.findOne({
        where: { id: stateId },
      });
      if (!stateRecord) {
        throw new HttpException('State Not Founded', HttpStatus.BAD_REQUEST);
      }
    }

    const cities: ICity[] = this.getCitiesByLib(countryRecord, stateRecord);

    const cityEntities = this.createCityEntities(cities, countryId, stateId);

    return await this.cityRepository.save(cityEntities);
  }

  // Helper FUNC
  // Countries Func
  async getAllCountriesRecords(limit: number, offset: number) {
    return this.countryRepository.find({
      take: limit,
      skip: offset,
      order: { createdDate: 'DESC' },
    });
  }

  createCountryEntities(countries: ICountry[]) {
    const countriesEntities: CountryEntity[] = [];
    countries.map((c) => {
      const nameAr = i18nCountries.getName(c.isoCode, 'ar') || c.name;
      const country = this.countryRepository.create({
        name: c.name,
        nameAr: nameAr,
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
      countriesEntities.push(country);
    });
    return countriesEntities;
  }

  async getCountryRecord(countryIso: string) {
    const countryRecord = await this.countryRepository.findOne({
      where: { isoCode: countryIso.toUpperCase() },
    });
    if (!countryRecord) {
      throw new HttpException('country Not Founded', HttpStatus.BAD_REQUEST);
    }
    return countryRecord;
  }
  // END COUNTRIES

  // states Func
  async getStateRecordsOfCountry(countryId: string) {
    return this.stateRepository.find({
      where: { country: { id: countryId } },
    });
  }

  async getStateRecord(stateIso: string) {
    const stateRecord = await this.stateRepository.findOne({
      where: { isoCode: stateIso.toUpperCase() },
    });
    if (!stateRecord) {
      throw new HttpException('state Not Founded', HttpStatus.BAD_REQUEST);
    }
    return stateRecord;
  }

  createStateEntities(states: IState[], countryId: string) {
    const stateEntities: StateEntity[] = [];

    for (const state of states) {
      // const nameAr = StateTranslate.getStateByCode(state.isoCode)?.name;
      // const nameAr = await translate(state.name, { to: 'ar' });

      const stateEntity: StateEntity = this.stateRepository.create({
        ...state,
        // nameAr: nameAr.text,
        latitude: state.latitude ?? undefined,
        longitude: state.longitude ?? undefined,
        country: { id: countryId },
      });

      stateEntities.push(stateEntity);
    }
    return stateEntities;
  }

  // END STATE FUNC

  async getCityRecord(cityName: string, stateId: string, countryId: string) {
    const stateRecord = await this.cityRepository.findOne({
      where: {
        name: cityName,
        state: { id: stateId },
        country: { id: countryId },
      },
    });
    if (!stateRecord) {
      throw new HttpException('city Not Founded', HttpStatus.BAD_REQUEST);
    }
    return stateRecord;
  }

  async getCityRecordsByStateOrCountry(countryId: string, stateId?: string) {
    return this.cityRepository.find({
      where: { country: { id: countryId }, state: { id: stateId } },
    });
  }

  getCitiesByLib(
    countryRecord: CountryEntity,
    stateRecord: StateEntity | null,
  ) {
    if (!stateRecord) {
      const cities = City.getCitiesOfCountry(countryRecord.isoCode);

      if (!cities) {
        throw new HttpException('Cities Not Founded', HttpStatus.BAD_REQUEST);
      }
      return cities;
    }

    // if (stateId) {
    // const stateRecord = await this.stateRepository.findOne({
    //   where: { id: stateId },
    // });
    const tempCities = City.getCitiesOfState(
      countryRecord.isoCode,
      stateRecord.isoCode,
    );
    if (!tempCities) {
      throw new HttpException('Cities Not Founded', HttpStatus.BAD_REQUEST);
    }
    return tempCities;
    // }
  }

  //   getCitiesByLib(
  //   countryRecord: CountryEntity,
  //   stateRecord: StateEntity | null,
  // ) {
  //   let finCities: ICity[] = [];
  //   let finCitiesAr: ICity[] = [];
  //   if (!stateRecord) {
  //     const cities = City.getCitiesOfCountry(countryRecord.isoCode);

  //     const citiesAr = CityTranslate.getCitiesOfCountry(countryRecord.isoCode);
  //   } else {
  //     cities = City.getCitiesOfState(countryRecord.isoCode, stateRecord.isoCode);
  //     citiesAr = CityTranslate.getCititesOfState(countryRecord.isoCode, stateRecord.isoCode) || [];
  //   }
  //   if (!cities.length) {
  //     throw new HttpException('Cities Not Founded', HttpStatus.BAD_REQUEST);
  //   }
  //   return { cities, citiesAr };
  // }

  createCityEntities(cities: ICity[], countryId: string, stateId?: string) {
    const cityEntities: CityEntity[] = [];

    for (const city of cities) {
      // const nameAr = CityTranslate.;
      // const nameAr = await translate(city.name, { to: 'ar' });
      const cityEntity = this.cityRepository.create({
        name: city.name,
        // nameAr: nameAr.text,
        latitude: city.latitude,
        longitude: city.longitude,
        state: stateId ? { id: stateId } : undefined,
        country: { id: countryId },
      } as Partial<CityEntity>);

      cityEntities.push(cityEntity);
    }
    return cityEntities;
  }

  async allowedCountries() {
    // const gulfIsoCodes = ['SA', 'AE', 'KW', 'OM', 'QA', 'BH'];

    return await this.countryRepository.find({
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
