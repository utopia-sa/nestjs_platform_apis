import { Test, TestingModule } from '@nestjs/testing';
import { CountryService } from './country.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CountryEntity } from '../country.entity';
import { PaginationResponseDto } from '../../common/dto/pagination-response.dto';
import { HttpException, HttpStatus } from '@nestjs/common';

// Mock i18n
jest.mock('i18n-iso-countries', () => ({
  registerLocale: jest.fn(),
  getName: jest.fn().mockImplementation((isoCode, lang) => {
    if (lang === 'ar') return `عربي-${isoCode}`;
    return undefined;
  }),
}));

describe('CountryService', () => {
  let service: CountryService;
  let repository: any;

  beforeEach(async () => {
    const mockRepository = {
      findAndCount: jest.fn(),
      create: jest.fn(),
      findOne: jest.fn(),
      find: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CountryService,
        {
          provide: getRepositoryToken(CountryEntity),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<CountryService>(CountryService);
    repository = module.get(getRepositoryToken(CountryEntity));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('getCountries', () => {
    it('should return a PaginationResponseDto', async () => {
      repository.findAndCount.mockResolvedValue([[{ id: '1' }], 1]);

      const result = await service.getCountries(10, 1, 'EG');

      expect(repository.findAndCount).toHaveBeenCalled();
      expect(result).toBeInstanceOf(PaginationResponseDto);
      expect(result.data.length).toBe(1);
      expect(result.totalCount).toBe(1);
    });
  });

  describe('createCountryEntities', () => {
    it('should map ICountry to CountryEntity creation objects', () => {
      const mockCountries: any[] = [
        {
          name: 'Egypt',
          isoCode: 'EG',
          flag: '🇪🇬',
          phonecode: '+20 and +2',
          currency: 'EGP',
          latitude: '26.820553',
          longitude: '30.802498',
        },
      ];

      repository.create.mockReturnValue({ isMockEntity: true });

      const result = service.createCountryEntities(mockCountries);

      expect(repository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'Egypt',
          nameLowerCase: 'egypt',
          isoCode: 'EG',
          phoneCode: '+20',
        }),
      );
      expect(result).toHaveLength(1);
    });
  });

  describe('getCountryRecord', () => {
    it('should throw an HttpException if country is not found', async () => {
      repository.findOne.mockResolvedValue(null);

      await expect(service.getCountryRecord('ZZ')).rejects.toThrow(
        new HttpException('Country Not Found', HttpStatus.BAD_REQUEST),
      );
    });

    it('should return the country record if found', async () => {
      const mockRecord = { id: 'country-1' };
      repository.findOne.mockResolvedValue(mockRecord);

      const result = await service.getCountryRecord('US');

      expect(repository.findOne).toHaveBeenCalledWith({
        where: { isoCode: 'US' },
      });
      expect(result).toEqual(mockRecord);
    });
  });

  describe('allowedCountries', () => {
    it('should return only allowed countries', async () => {
      repository.find.mockResolvedValue([{ id: '1' }]);

      const result = await service.allowedCountries();

      expect(repository.find).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { isAllowed: true },
        }),
      );
      expect(result).toHaveLength(1);
    });
  });
});
