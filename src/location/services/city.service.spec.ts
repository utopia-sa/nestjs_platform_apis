import { Test, TestingModule } from '@nestjs/testing';
import { CityService } from './city.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CityEntity } from '../city.entity';
import { CountryEntity } from '../country.entity';
import { StateEntity } from '../entitites/state.entity';
import { StateService } from './state.service';
import { HttpException, HttpStatus } from '@nestjs/common';
import { PaginationResponseDto } from '../../common/dto/pagination-response.dto';
import { City, State } from 'country-state-city';

// Mock country-state-city
jest.mock('country-state-city', () => ({
  City: {
    getCitiesOfCountry: jest.fn(),
    getCitiesOfState: jest.fn(),
  },
  State: {
    getStatesOfCountry: jest.fn(),
    getStateByCode: jest.fn(),
  },
}));

describe('CityService', () => {
  let service: CityService;
  let cityRepository: any;
  let countryRepository: any;
  let stateRepository: any;
  let stateService: any;

  beforeEach(async () => {
    const mockCityRepository = {
      find: jest.fn(),
      findOne: jest.fn(),
      findAndCount: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
      createQueryBuilder: jest.fn(),
    };

    const mockCountryRepository = {
      findOne: jest.fn(),
    };

    const mockStateRepository = {
      findOne: jest.fn(),
    };

    const mockStateService = {
      createStateRecord: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CityService,
        {
          provide: getRepositoryToken(CityEntity),
          useValue: mockCityRepository,
        },
        {
          provide: getRepositoryToken(CountryEntity),
          useValue: mockCountryRepository,
        },
        {
          provide: getRepositoryToken(StateEntity),
          useValue: mockStateRepository,
        },
        {
          provide: StateService,
          useValue: mockStateService,
        },
      ],
    }).compile();

    service = module.get<CityService>(CityService);
    cityRepository = module.get(getRepositoryToken(CityEntity));
    countryRepository = module.get(getRepositoryToken(CountryEntity));
    stateRepository = module.get(getRepositoryToken(StateEntity));
    stateService = module.get(StateService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('getCities', () => {
    it('should throw an error if country record does not exist', async () => {
      countryRepository.findOne.mockResolvedValue(null);

      await expect(service.getCities('fake-country')).rejects.toThrow(
        new HttpException('Country Not Found', HttpStatus.BAD_REQUEST),
      );
    });

    it('should return existing city records from the DB if they exist', async () => {
      countryRepository.findOne.mockResolvedValue({ id: 'c-1', isoCode: 'US' });
      // Mocking getCityRecordsByStateOrCountry internally mapping to cityRepository.find
      cityRepository.find.mockResolvedValue([{ id: 'city-1' }]);

      const result = await service.getCities('c-1');
      expect(result).toEqual([{ id: 'city-1' }]);
    });
  });

  describe('getCityRecord', () => {
    it('should throw error if city not found', async () => {
      cityRepository.findOne.mockResolvedValue(null);

      await expect(service.getCityRecord('NY', 's-1', 'c-1')).rejects.toThrow(
        new HttpException('City Not Found', HttpStatus.BAD_REQUEST),
      );
    });

    it('should return the found city record', async () => {
      cityRepository.findOne.mockResolvedValue({ id: 'city-2' });

      const result = await service.getCityRecord('LA', 's-1', 'c-1');

      expect(result.id).toBe('city-2');
    });
  });

  describe('getCitiesOfCountry', () => {
    it('should throw an error if offset is 0', async () => {
      await expect(service.getCitiesOfCountry('c-1', 10, 0)).rejects.toThrow(
        new HttpException('offset must be positive', HttpStatus.BAD_REQUEST),
      );
    });

    it('should throw an error if country does not exist', async () => {
      countryRepository.findOne.mockResolvedValue(null);

      await expect(service.getCitiesOfCountry('c-1', 10, 1)).rejects.toThrow(
        new HttpException('Country Is Not Exist', HttpStatus.BAD_REQUEST),
      );
    });
  });

  describe('updateCityArabicName', () => {
    it('should update the nameAr of a city if found', async () => {
      const mockCity = { id: 'city-1', nameAr: 'oldName' };
      cityRepository.findOne.mockResolvedValue(mockCity);
      cityRepository.save.mockResolvedValue({ ...mockCity, nameAr: 'نيويورك' });

      const payload = { cityId: 'city-1', nameAr: 'نيويورك' };
      const result = await service.updateCityArabicName(payload);

      expect(cityRepository.save).toHaveBeenCalledWith({
        id: 'city-1',
        nameAr: 'نيويورك',
      });
      expect(result.nameAr).toBe('نيويورك');
    });

    it('should throw an error if city not found to update', async () => {
      cityRepository.findOne.mockResolvedValue(null);

      const payload = { cityId: 'city-wrong', nameAr: 'New' };
      await expect(service.updateCityArabicName(payload)).rejects.toThrow(
        new HttpException('City not found', HttpStatus.NOT_FOUND),
      );
    });
  });
});
