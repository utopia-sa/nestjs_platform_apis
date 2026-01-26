import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CountryEntity } from './country.entity';
// import translate from '@iamtraction/google-translate';
import { ILike, Repository } from 'typeorm';
import { State, City, ICountry, IState, ICity } from 'country-state-city';

import * as i18nCountries from 'i18n-iso-countries';
import arLocale from 'i18n-iso-countries/langs/ar.json';

i18nCountries.registerLocale(arLocale);

import { StateEntity } from './state.entity';
import { TimezoneEntity } from './timezone.entity';
import { CityEntity } from './city.entity';
import { CityWithStateDto } from './Dto/city-with-state.dto';
import { PaginationResponseDto } from 'src/utils/dto/pagination-response.dto';
import { UpdateCityArabicNameDto } from './Dto/update-city-arabic-name.dto';
import { PaginationSearchDto } from 'src/utils/dto/common-dtos/query/compination/pagination-search.dto';
import { SearchQueryDto } from 'src/utils/dto/common-dtos/query/search-query.dto';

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

  async getCountries(limit: number, offset: number, searchString?: string) {
    const [items, total] = await this.getAllCountriesRecords(
      limit,
      offset,
      searchString,
    );
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getStates(
    countryId: string,
    limit: number,
    offset: number,
    searchString?: string,
  ) {
    console.log(`State Log`);
    const countryRecord = await this.countryRepository.findOne({
      where: { id: countryId },
    });

    if (!countryRecord) {
      throw new HttpException('Country Not Founded', HttpStatus.BAD_REQUEST);
    }

    let states: IState[] = State.getStatesOfCountry(countryRecord?.isoCode);

    if (searchString) {
      const iLike = (state: string, searchString: string) =>
        state.toLowerCase().includes(searchString.toLowerCase());

      states = states.filter((s) => iLike(s.name, searchString));
    }
    const total = states.length;
    states = states.slice(offset, offset + limit);
    console.log(states.length);
    return new PaginationResponseDto(states, total, states.length, offset);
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
  // async getAllCountriesRecords(
  //   limit: number,
  //   offset: number,
  //   searchString: string,
  // ) {
  //   return this.countryRepository.findAndCount({
  //     take: limit,
  //     skip: offset,
  //     order: { createdDate: 'DESC' },
  //   });
  // }
  async getAllCountriesRecords(
    limit: number,
    offset: number,
    searchString?: string,
  ) {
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
      where,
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

  // async getCitiesOfCountry(
  //   countryId: string,
  //   limit: number,
  //   offset: number,
  //   searchString?: string,
  // ) {
  //   console.log(searchString);
  //   if (offset === 0) {
  //     throw new HttpException(
  //       `offset must be positive`,
  //       HttpStatus.BAD_REQUEST,
  //     );
  //   }
  //   const countryRecord = await this.countryRepository.findOne({
  //     where: { id: countryId },
  //   });

  //   if (!countryRecord) {
  //     throw new HttpException(`Country Is Not Exist`, HttpStatus.BAD_REQUEST);
  //   }

  //   const allowedCities = await this.cityRepository.find({
  //     where: { country: { id: countryId } },
  //   });

  //   // If city names are unique and case-insensitive in DB:
  //   const dbCitiesMap = new Map(
  //     allowedCities.map((city) => [city.name.toLowerCase(), city.isEnabled]),
  //   );

  //   const countryCode = countryRecord.isoCode;
  //   const states = State.getStatesOfCountry(countryCode);

  //   const cityStatePairs: CityWithStateDto[] = [];
  //   states.forEach((state) => {
  //     const cities = City.getCitiesOfState(countryCode, state.isoCode);
  //     cities.forEach((city) => {
  //       cityStatePairs.push({
  //         countryId: countryId,
  //         cityName: city.name,
  //         stateName: state.name,
  //         stateCode: state.isoCode,
  //         isEnabled: dbCitiesMap.get(city.name.toLowerCase()) ?? false,
  //       });
  //     });
  //   });

  //   cityStatePairs.sort((a, b) => a.cityName.localeCompare(b.cityName));

  //   // PAGINATION as before
  //   const items = cityStatePairs.slice(offset, offset + limit);
  //   return new PaginationResponseDto(
  //     items,
  //     cityStatePairs.length,
  //     items.length,
  //     offset,
  //   );
  // }

  async getCitiesOfCountry(
    countryId: string,
    limit: number,
    offset: number,
    searchString?: string,
  ) {
    console.log(searchString);
    if (offset === 0) {
      throw new HttpException(
        `offset must be positive`,
        HttpStatus.BAD_REQUEST,
      );
    }
    const countryRecord = await this.countryRepository.findOne({
      where: { id: countryId },
    });

    if (!countryRecord) {
      throw new HttpException(`Country Is Not Exist`, HttpStatus.BAD_REQUEST);
    }

    const allowedCities = await this.cityRepository.find({
      where: { country: { id: countryId } },
    });

    // If city names are unique and case-insensitive in DB:
    // const dbCitiesMap = new Map(
    //   allowedCities.map((city) => [city.name.toLowerCase(), city.isEnabled]),
    // );
    const dbCitiesMap = new Map(
      allowedCities.map((city) => [
        city.name.toLowerCase(),
        {
          id: city.id,
          isEnabled: city.isEnabled,
          nameAr: city.nameAr,
          name: city.name,
        },
      ]),
    );

    const countryCode = countryRecord.isoCode;
    const states = State.getStatesOfCountry(countryCode);

    const cityStatePairs: CityWithStateDto[] = [];
    states.forEach((state) => {
      const cities = City.getCitiesOfState(countryCode, state.isoCode);
      cities.forEach((city) => {
        cityStatePairs.push({
          countryId: countryId,
          cityName: city.name,
          cityNameAr:
            dbCitiesMap.get(city.name.toLowerCase())?.nameAr ?? undefined,
          stateName: state.name,
          stateCode: state.isoCode,
          cityId: dbCitiesMap.get(city.name.toLowerCase())?.id ?? undefined,
          isEnabled:
            dbCitiesMap.get(city.name.toLowerCase())?.isEnabled ?? false,
        });
      });
    });

    // Filter by searchString if provided
    let filteredPairs = cityStatePairs;
    if (searchString && searchString.trim() !== '') {
      const lowerSearch = searchString.toLowerCase().trim();
      filteredPairs = cityStatePairs.filter(
        (pair) => pair.cityName.toLowerCase().includes(lowerSearch),
        // Or to allow searching also in state:
        // || pair.stateName.toLowerCase().includes(lowerSearch)
      );
    }

    filteredPairs.sort((a, b) => a.cityName.localeCompare(b.cityName));

    // PAGINATION as before
    const skip = (offset - 1) * limit;

    const items = filteredPairs.slice(skip, skip + limit);

    return new PaginationResponseDto(
      items,
      filteredPairs.length,
      items.length,
      offset,
    );
  }

  async getCitiesOfState(
    countryId: string,
    stateCode: string,
    limit: number,
    offset: number,
    searchString?: string,
  ) {
    if (offset === 0) {
      throw new HttpException(
        `offset must be positive`,
        HttpStatus.BAD_REQUEST,
      );
    }

    const countryRecord = await this.countryRepository.findOne({
      where: { id: countryId },
    });

    if (!countryRecord) {
      throw new HttpException(`Country Is Not Exist`, HttpStatus.BAD_REQUEST);
    }

    const state = State.getStateByCode(stateCode);

    if (!state) {
      throw new HttpException(`State Is Not Exist`, HttpStatus.BAD_REQUEST);
    }

    const allowedCities = await this.cityRepository.find({
      where: { country: { id: countryId }, state: { isoCode: stateCode } },
    });

    const dbCitiesMap = new Map(
      allowedCities.map((city) => [city.name.toLowerCase(), city.isEnabled]),
    );

    const countryCode = countryRecord.isoCode;

    let cityStatePairs: CityWithStateDto[] = [];
    const cities = City.getCitiesOfState(countryCode, stateCode);
    cities.forEach((city) => {
      cityStatePairs.push({
        countryId: countryId,
        cityName: city.name,
        stateName: state.name,
        stateCode: state.isoCode,
        isEnabled: dbCitiesMap.get(city.name.toLowerCase()) ?? false,
      });
    });

    cityStatePairs.sort((a, b) => a.cityName.localeCompare(b.cityName));

    // PAGINATION as before
    if (searchString) {
      const iLike = (state: string, searchString: string) =>
        state.toLowerCase().includes(searchString.toLowerCase());

      cityStatePairs = cityStatePairs.filter((s) =>
        iLike(s.cityName, searchString),
      );
    }
    cityStatePairs = cityStatePairs.slice(offset, offset + limit);
    return new PaginationResponseDto(
      cityStatePairs,
      cityStatePairs.length,
      cityStatePairs.length,
      offset,
    );
  }

  // async enableCity(cityWithState: CityWithStateDto) {
  //   const { countryId, stateName, stateCode, cityName } = cityWithState;

  //   const countryRecord = await this.countryRepository.findOne({
  //     where: { id: countryId },
  //   });

  //   if (!countryRecord) {
  //     throw new HttpException('Country does not exist', HttpStatus.BAD_REQUEST);
  //   }
  //   const countryCode = countryRecord.isoCode;

  //   // 2. Find the correct state using isoCode
  //   // const state = State.getStateByCode(stateCode);
  //   // const states = State.getStatesOfCountry(countryCode);

  //   const stateRecord = await this.stateRepository.findOne({
  //     where: { isoCode: stateCode },
  //   });

  //   // if(stateRecord)

  //   const matchingState = stateRecord
  //     ? stateRecord
  //     : State.getStateByCode(stateCode);

  //   if (!matchingState) {
  //     throw new HttpException(
  //       'State not found for provided code/name',
  //       HttpStatus.BAD_REQUEST,
  //     );
  //   }

  //   const stateNewRecord = stateRecord
  //     ? stateRecord
  //     : await this.createStateRecord(matchingState as IState, countryId);

  //   // 3. Find the city info using cityName
  //   const cities = City.getCitiesOfState(countryCode, stateCode);
  //   const city = cities.find((city) => city.name === cityName);
  //   if (!city) {
  //     throw new HttpException(
  //       'City not found in provided state',
  //       HttpStatus.BAD_REQUEST,
  //     );
  //   }

  //   // 4. Insert or enable the city in your database (pseudo code)
  //   // await this.cityRepository.save({ ...your fields, name: city.name, state: stateName, ... });

  //   // return something if you wish:

  //   return city;
  // }

  // ... existing code ...

  async enableCity(cityWithState: CityWithStateDto) {
    const { countryId, stateCode, cityName } = cityWithState;

    // 1. Validate country exists
    const countryRecord = await this.countryRepository.findOne({
      where: { id: countryId },
    });
    if (!countryRecord) {
      throw new HttpException('Country does not exist', HttpStatus.BAD_REQUEST);
    }
    const countryCode = countryRecord.isoCode;

    // Check If the city already in the db
    const existingCity = await this.cityRepository.findOne({
      where: {
        name: cityName,
        country: { id: countryId },
        state: { isoCode: stateCode },
      },
    });

    if (existingCity) {
      existingCity.isEnabled = !existingCity.isEnabled;
      return this.cityRepository.save(existingCity);
    }

    // 2. Find or create the state
    let stateRecord: StateEntity | null = null;
    if (stateCode) {
      stateRecord = await this.stateRepository.findOne({
        where: { isoCode: stateCode },
      });
      if (!stateRecord) {
        const matchingState = State.getStateByCode(stateCode);
        if (!matchingState) {
          throw new HttpException(
            'State not found for provided code/name',
            HttpStatus.BAD_REQUEST,
          );
        }
        stateRecord = await this.createStateRecord(matchingState, countryId);
      }
    }

    // 3. Ensure the city exists in the list for the state/country
    const cities = City.getCitiesOfState(countryCode, stateCode);
    const city = cities.find((c) => c.name === cityName);
    if (!city) {
      throw new HttpException(
        'City not found in provided state',
        HttpStatus.BAD_REQUEST,
      );
    }

    const cityRecord = this.cityRepository.create({
      name: city.name,
      latitude: city.latitude,
      longitude: city.longitude,
      state: stateRecord ?? undefined,
      country: countryRecord,
      isEnable: true,
    } as Partial<CityEntity>);

    await this.cityRepository.save(cityRecord);

    return cityRecord;
  }

  // ... rest of code ...

  async createStateRecord(state: IState, countryId: string) {
    const stateEntity = this.stateRepository.create({
      ...state,
      // nameAr: nameAr.text,
      latitude: state.latitude ?? undefined,
      longitude: state.longitude ?? undefined,
      country: { id: countryId },
    });

    return await this.stateRepository.save(stateEntity);
  }

  async getEnabledCitiesOfCountry(
    countryId: string,
    queryParams: PaginationSearchDto,
  ) {
    const { limit, offset, searchString } = queryParams;

    const [items, total] = await this.cityRepository.findAndCount({
      where: [
        {
          country: { id: countryId },
          name: searchString ? ILike(`%${searchString}%`) : undefined,
        },
        {
          country: { id: countryId },
          nameAr: searchString ? ILike(`%${searchString}%`) : undefined,
        },
      ],
      relations: { country: true, state: true },
      take: limit,
      skip: (offset - 1) * limit,
    });

    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getInstituteCities(queryParam: SearchQueryDto) {
    const { searchString } = queryParam;

    // return await this.cityRepository.find({
    //   where: [
    //     {
    //       name: searchString ? ILike(`%${searchString}%`) : undefined,
    //       branch: true,
    //     },
    //     {
    //       nameAr: searchString ? ILike(`%${searchString}%`) : undefined,
    //       branch: true,
    //     },
    //   ],
    //   relations: { country: true },
    // });

    const qb = this.cityRepository
      .createQueryBuilder('city')
      .innerJoin('city.branch', 'branch') // only cities with at least one branch
      .leftJoinAndSelect('city.country', 'country')
      .where('city.isEnabled = :isEnabled', { isEnabled: true });

    if (searchString) {
      qb.andWhere('(city.name ILIKE :search OR city.nameAr ILIKE :search)', {
        search: `%${searchString}%`,
      });
    }

    const cities = await qb.getMany();
    return cities;
  }

  async updateCityArabicName(payload: UpdateCityArabicNameDto) {
    const { cityId, nameAr } = payload;
    const city = await this.cityRepository.findOne({ where: { id: cityId } });
    if (!city) {
      throw new HttpException('City not found', HttpStatus.NOT_FOUND);
    }
    city.nameAr = nameAr;
    await this.cityRepository.save(city);
    return city;
  }
}
