import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { City, ICity, State } from 'country-state-city';
import { CityEntity } from '../entitites/city.entity';
import { CountryEntity } from '../entitites/country.entity';
import { StateEntity } from '../entitites/state.entity';
import { StateService } from './state.service';
import { CityWithStateDto } from '../Dto/city-with-state.dto';
import { UpdateCityArabicNameDto } from '../Dto/update-city-arabic-name.dto';
import { PaginationResponseDto } from '../../common/dto/pagination-response.dto';
import { PaginationSearchDto } from '../../common/dto/pagination-search.dto';
import { SearchQueryDto } from '../../common/dto/search-query.dto';

/**
 * Handles all city-related operations.
 */
@Injectable()
export class CityService {
  constructor(
    @InjectRepository(CityEntity)
    private readonly cityRepository: Repository<CityEntity>,
    @InjectRepository(CountryEntity)
    private readonly countryRepository: Repository<CountryEntity>,
    @InjectRepository(StateEntity)
    private readonly stateRepository: Repository<StateEntity>,

    private readonly stateService: StateService,
  ) {}

  async getCities(countryId: string, stateId?: string) {
    const countryRecord = await this.countryRepository.findOne({
      where: { id: countryId },
    });

    if (!countryRecord) {
      throw new HttpException('Country Not Found', HttpStatus.BAD_REQUEST);
    }

    const cityRecords = await this.getCityRecordsByStateOrCountry(
      countryId,
      stateId,
    );
    if (cityRecords.length > 0) {
      return cityRecords;
    }

    let stateRecord: StateEntity | null = null;
    if (stateId) {
      stateRecord = await this.stateRepository.findOne({
        where: { id: stateId },
      });
      if (!stateRecord) {
        throw new HttpException('State Not Found', HttpStatus.BAD_REQUEST);
      }
    }

    const cities: ICity[] = this.getCitiesByLib(countryRecord, stateRecord);
    const cityEntities = this.createCityEntities(cities, countryId, stateId);

    return this.cityRepository.save(cityEntities);
  }

  async getCityRecord(cityName: string, stateId: string, countryId: string) {
    const record = await this.cityRepository.findOne({
      where: {
        name: cityName,
        state: { id: stateId },
        country: { id: countryId },
      },
    });
    if (!record) {
      throw new HttpException('City Not Found', HttpStatus.BAD_REQUEST);
    }
    return record;
  }

  async getCityRecordsByStateOrCountry(countryId: string, stateId?: string) {
    return this.cityRepository.find({
      where: { country: { id: countryId }, state: { id: stateId } },
    });
  }

  getCitiesByLib(
    countryRecord: CountryEntity,
    stateRecord: StateEntity | null,
  ): ICity[] {
    if (!stateRecord) {
      const cities = City.getCitiesOfCountry(countryRecord.isoCode);
      if (!cities) {
        throw new HttpException('Cities Not Found', HttpStatus.BAD_REQUEST);
      }
      return cities;
    }

    const tempCities = City.getCitiesOfState(
      countryRecord.isoCode,
      stateRecord.isoCode,
    );
    if (!tempCities) {
      throw new HttpException('Cities Not Found', HttpStatus.BAD_REQUEST);
    }
    return tempCities;
  }

  createCityEntities(cities: ICity[], countryId: string, stateId?: string) {
    return cities.map((city) =>
      this.cityRepository.create({
        name: city.name,
        latitude: city.latitude,
        longitude: city.longitude,
        state: stateId ? { id: stateId } : undefined,
        country: { id: countryId },
      } as Partial<CityEntity>),
    );
  }

  async getCitiesOfCountry(
    countryId: string,
    limit: number,
    offset: number,
    searchString?: string,
  ) {
    if (offset === 0) {
      throw new HttpException(
        'offset must be positive',
        HttpStatus.BAD_REQUEST,
      );
    }

    const countryRecord = await this.countryRepository.findOne({
      where: { id: countryId },
    });

    if (!countryRecord) {
      throw new HttpException('Country Is Not Exist', HttpStatus.BAD_REQUEST);
    }

    const allowedCities = await this.cityRepository.find({
      where: { country: { id: countryId } },
    });

    const dbCitiesMap = new Map(
      allowedCities.map((city) => [
        city.name.toLowerCase(),
        {
          id: city.id,
          isEnabled: city.isEnabled,
          nameAr: city.nameAr,
          name: city.name,
          compositeKey: city.compositeKey,
        },
      ]),
    );

    const countryCode = countryRecord.isoCode;
    const states = State.getStatesOfCountry(countryCode);

    const cityStatePairs: CityWithStateDto[] = [];
    states.forEach((state) => {
      const cities = City.getCitiesOfState(countryCode, state.isoCode);
      cities.forEach((city) => {
        const cityFromDb = dbCitiesMap.get(city.name.toLowerCase());
        cityStatePairs.push({
          countryId,
          cityName: city.name,
          cityNameAr: cityFromDb?.nameAr ?? undefined,
          stateName: state.name,
          stateCode: state.isoCode,
          cityId: cityFromDb?.id ?? undefined,
          isEnabled: cityFromDb?.isEnabled ?? false,
          compositeKey:
            cityFromDb?.compositeKey ??
            `${countryRecord.name.toLowerCase()}_${city.name.toLowerCase()}`,
        });
      });
    });

    let filteredPairs = cityStatePairs;
    if (searchString && searchString.trim() !== '') {
      const lowerSearch = searchString.toLowerCase().trim();
      filteredPairs = cityStatePairs.filter((pair) =>
        pair.cityName.toLowerCase().includes(lowerSearch),
      );
    }

    filteredPairs.sort((a, b) => a.cityName.localeCompare(b.cityName));

    const skip = (offset - 1) * limit;
    const items = filteredPairs.slice(skip, skip + limit);

    return new PaginationResponseDto(
      items,
      filteredPairs.length,
      items.length,
      offset,
    );
  }

  // async getCitiesOfState(
  //   countryId: string,
  //   stateCode: string,
  //   limit: number,
  //   offset: number,
  //   searchString?: string,
  // ) {
  //   if (offset === 0) {
  //     throw new HttpException(
  //       'offset must be positive',
  //       HttpStatus.BAD_REQUEST,
  //     );
  //   }

  //   const countryRecord = await this.countryRepository.findOne({
  //     where: { id: countryId },
  //   });

  //   if (!countryRecord) {
  //     throw new HttpException('Country Is Not Exist', HttpStatus.BAD_REQUEST);
  //   }

  //   const state = State.getStateByCode(stateCode);
  //   if (!state) {
  //     throw new HttpException('State Is Not Exist', HttpStatus.BAD_REQUEST);
  //   }

  //   const allowedCities = await this.cityRepository.find({
  //     where: { country: { id: countryId }, state: { isoCode: stateCode } },
  //   });

  //   const dbCitiesMap = new Map(
  //     allowedCities.map((city) => [city.name.toLowerCase(), city.isEnabled]),
  //   );

  //   const countryCode = countryRecord.isoCode;

  //   let cityStatePairs: CityWithStateDto[] = [];
  //   const cities = City.getCitiesOfState(countryCode, stateCode);
  //   cities.forEach((city) => {
  //     cityStatePairs.push({
  //       countryId,
  //       cityName: city.name,
  //       stateName: state.name,
  //       stateCode: state.isoCode,
  //       isEnabled: dbCitiesMap.get(city.name.toLowerCase()) ?? false,
  //     });
  //   });

  //   cityStatePairs.sort((a, b) => a.cityName.localeCompare(b.cityName));

  //   if (searchString) {
  //     const lowerSearch = searchString.toLowerCase();
  //     cityStatePairs = cityStatePairs.filter((s) =>
  //       s.cityName.toLowerCase().includes(lowerSearch),
  //     );
  //   }

  //   cityStatePairs = cityStatePairs.slice(offset, offset + limit);

  //   return new PaginationResponseDto(
  //     cityStatePairs,
  //     cityStatePairs.length,
  //     cityStatePairs.length,
  //     offset,
  //   );
  // }

  async enableToggleCity(cityWithState: CityWithStateDto) {
    const { countryId, stateCode, cityName } = cityWithState;

    const countryRecord = await this.countryRepository.findOne({
      where: { id: countryId },
    });
    if (!countryRecord) {
      throw new HttpException('Country does not exist', HttpStatus.BAD_REQUEST);
    }
    const countryCode = countryRecord.isoCode;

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
        stateRecord = await this.stateService.createStateRecord(
          matchingState,
          countryId,
        );
      }
    }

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

  async enableCity(cityWithState: CityWithStateDto) {
    const { countryId, stateCode, cityName } = cityWithState;

    const countryRecord = await this.countryRepository.findOne({
      where: { id: countryId },
    });

    if (!countryRecord) {
      throw new HttpException('Country does not exist', HttpStatus.BAD_REQUEST);
    }

    const countryCode = countryRecord.isoCode;

    const existingCity = await this.cityRepository.findOne({
      where: {
        name: cityName,
        country: { id: countryId },
        state: stateCode ? { isoCode: stateCode } : undefined,
      },
      relations: { country: true, state: true },
    });

    // If city already exists, just enable it
    if (existingCity) {
      if (!existingCity.isEnabled) {
        existingCity.isEnabled = true;
        await this.cityRepository.save(existingCity);
      }

      return existingCity;
    }

    let stateRecord: StateEntity | null = null;

    if (stateCode) {
      stateRecord = await this.stateRepository.findOne({
        where: { isoCode: stateCode, country: { id: countryId } },
        // relations: { country: true },
      });

      if (!stateRecord) {
        const matchingState = State.getStateByCode(stateCode);

        if (!matchingState) {
          throw new HttpException(
            'State not found for provided code/name',
            HttpStatus.BAD_REQUEST,
          );
        }

        stateRecord = await this.stateService.createStateRecord(
          matchingState,
          countryId,
        );
      }
    }

    const cities = City.getCitiesOfState(countryCode, stateCode);
    const city = cities.find(
      (c) => c.name.toLowerCase() === cityName.toLowerCase(),
    );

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
      isEnabled: true,
      compositeKey: `${countryRecord.name.toLowerCase()}_${city.name.toLowerCase()}`,
    } as Partial<CityEntity>);

    await this.cityRepository.save(cityRecord);
    return cityRecord;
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

    const qb = this.cityRepository
      .createQueryBuilder('city')
      .innerJoin('city.branch', 'branch')
      .leftJoinAndSelect('city.country', 'country')
      .where('city.isEnabled = :isEnabled', { isEnabled: true });

    if (searchString) {
      qb.andWhere('(city.name ILIKE :search OR city.nameAr ILIKE :search)', {
        search: `%${searchString}%`,
      });
    }

    return qb.getMany();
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
