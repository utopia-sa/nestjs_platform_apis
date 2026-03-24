import { Test, TestingModule } from '@nestjs/testing';
import { StateService } from './state.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { StateEntity } from '../entitites/state.entity';
import { CountryEntity } from '../country.entity';
import { State } from 'country-state-city';
import { HttpException, HttpStatus } from '@nestjs/common';
import { PaginationResponseDto } from '../../common/dto/pagination-response.dto';

// Mock country-state-city
jest.mock('country-state-city', () => ({
  State: {
    getStatesOfCountry: jest.fn(),
  },
}));

describe('StateService', () => {
  let service: StateService;
  let stateRepository: any;
  let countryRepository: any;

  beforeEach(async () => {
    const mockStateRepository = {
      find: jest.fn(),
      findOne: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
    };

    const mockCountryRepository = {
      findOne: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StateService,
        {
          provide: getRepositoryToken(StateEntity),
          useValue: mockStateRepository,
        },
        {
          provide: getRepositoryToken(CountryEntity),
          useValue: mockCountryRepository,
        },
      ],
    }).compile();

    service = module.get<StateService>(StateService);
    stateRepository = module.get(getRepositoryToken(StateEntity));
    countryRepository = module.get(getRepositoryToken(CountryEntity));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('getStates', () => {
    it('should throw an HttpException if country is not found', async () => {
      countryRepository.findOne.mockResolvedValue(null);

      await expect(service.getStates('invalid-id', 10, 0)).rejects.toThrow(
        new HttpException('Country Not Found', HttpStatus.BAD_REQUEST),
      );
    });

    it('should return paginated states from country-state-city', async () => {
      countryRepository.findOne.mockResolvedValue({
        id: 'US-ID',
        isoCode: 'US',
      });
      const mockStates = [
        { name: 'California', isoCode: 'CA', countryCode: 'US' },
        { name: 'Texas', isoCode: 'TX', countryCode: 'US' },
      ];
      (State.getStatesOfCountry as jest.Mock).mockReturnValue(mockStates);

      const result = await service.getStates('US-ID', 1, 0, 'cali');

      expect(result).toBeInstanceOf(PaginationResponseDto);
      expect(result.data).toHaveLength(1);
      expect(result.data[0].name).toBe('California');
      expect(result.totalCount).toBe(1);
    });
  });

  describe('getStateRecordsOfCountry', () => {
    it('should return states belonging to a country', async () => {
      const mockRecords = [{ id: '1' }];
      stateRepository.find.mockResolvedValue(mockRecords);

      const result = await service.getStateRecordsOfCountry('country-1');

      expect(stateRepository.find).toHaveBeenCalledWith({
        where: { country: { id: 'country-1' } },
      });
      expect(result).toEqual(mockRecords);
    });
  });

  describe('getStateRecord', () => {
    it('should throw if state is not found', async () => {
      stateRepository.findOne.mockResolvedValue(null);

      await expect(service.getStateRecord('XX')).rejects.toThrow(
        new HttpException('State Not Found', HttpStatus.BAD_REQUEST),
      );
    });

    it('should return state record if found', async () => {
      const mockRecord = { id: 'state-1' };
      stateRepository.findOne.mockResolvedValue(mockRecord);

      const result = await service.getStateRecord('CA');

      expect(stateRepository.findOne).toHaveBeenCalledWith({
        where: { isoCode: 'CA' },
      });
      expect(result).toEqual(mockRecord);
    });
  });

  describe('createStateEntities', () => {
    it('should map IState to StateEntity creation objects', () => {
      const mockStates: any[] = [{ name: 'TestState', isoCode: 'TS' }];
      stateRepository.create.mockReturnValue({ isMockEntity: true });

      const result = service.createStateEntities(mockStates, 'country-1');

      expect(stateRepository.create).toHaveBeenCalledWith({
        name: 'TestState',
        isoCode: 'TS',
        latitude: undefined,
        longitude: undefined,
        country: { id: 'country-1' },
      });
      expect(result).toHaveLength(1);
    });
  });

  describe('createStateRecord', () => {
    it('should create and save a single state record', async () => {
      const mockState: any = { name: 'NewState' };
      stateRepository.create.mockReturnValue(mockState);
      stateRepository.save.mockResolvedValue({ id: 'new-id', ...mockState });

      const result = await service.createStateRecord(mockState, 'country-1');

      expect(stateRepository.save).toHaveBeenCalledWith(mockState);
      expect(result.id).toBe('new-id');
    });
  });
});
