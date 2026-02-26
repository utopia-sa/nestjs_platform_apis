import { Test, TestingModule } from '@nestjs/testing';
import { AccommodationSubTypeService } from './accommodation-sub-type.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AccommodationDietTypeEntity } from '../sub-entities/accommodation-diet-type.entity';
import { AccommodationBathroomTypeEntity } from '../sub-entities/accommodation-bathroom-type.entity';
import { AccommodationRoomTypeEntity } from '../sub-entities/accommodation-room-type.entity';
import { AccommodationTypeEntity } from '../sub-entities/accommodation-type.entity';
import { HttpException, HttpStatus } from '@nestjs/common';

describe('AccommodationSubTypeService', () => {
  let service: AccommodationSubTypeService;
  let dietTypeRepo: any;
  let bathroomTypeRepo: any;
  let roomTypeRepo: any;
  let accommodationTypeRepo: any;

  beforeEach(async () => {
    const mockRepo = {
      find: jest.fn(),
      exists: jest.fn(),
      save: jest.fn().mockImplementation((dto) => dto),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AccommodationSubTypeService,
        {
          provide: getRepositoryToken(AccommodationDietTypeEntity),
          useValue: { ...mockRepo },
        },
        {
          provide: getRepositoryToken(AccommodationBathroomTypeEntity),
          useValue: { ...mockRepo },
        },
        {
          provide: getRepositoryToken(AccommodationRoomTypeEntity),
          useValue: { ...mockRepo },
        },
        {
          provide: getRepositoryToken(AccommodationTypeEntity),
          useValue: { ...mockRepo },
        },
      ],
    }).compile();

    service = module.get<AccommodationSubTypeService>(
      AccommodationSubTypeService,
    );
    dietTypeRepo = module.get(getRepositoryToken(AccommodationDietTypeEntity));
    bathroomTypeRepo = module.get(
      getRepositoryToken(AccommodationBathroomTypeEntity),
    );
    roomTypeRepo = module.get(getRepositoryToken(AccommodationRoomTypeEntity));
    accommodationTypeRepo = module.get(
      getRepositoryToken(AccommodationTypeEntity),
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  // --- Diet Types ---
  describe('Diet Types', () => {
    it('getDietTypes: should find diet types', async () => {
      dietTypeRepo.find.mockResolvedValue([{ name: 'Vegan' }]);
      const result = await service.getDietTypes(true);
      expect(dietTypeRepo.find).toHaveBeenCalledWith({
        where: { isDefault: true },
      });
      expect(result).toHaveLength(1);
    });

    it('createDietType: should throw if exists', async () => {
      dietTypeRepo.exists.mockResolvedValue(true);
      await expect(
        service.createDietType({ name: 'V' } as any),
      ).rejects.toThrow(
        new HttpException('Diet Type Already Exist', HttpStatus.BAD_REQUEST),
      );
    });

    it('createDietType: should save if not exists', async () => {
      dietTypeRepo.exists.mockResolvedValue(false);
      const result = await service.createDietType({ name: 'V' } as any);
      expect(dietTypeRepo.save).toHaveBeenCalledWith({ name: 'V' });
      expect(result.name).toBe('V');
    });
  });

  // --- Bathroom Types ---
  describe('Bathroom Types', () => {
    it('getBathroomTypes: should find bathroom types', async () => {
      bathroomTypeRepo.find.mockResolvedValue([{ name: 'Shared' }]);
      await service.getBathroomTypes(false);
      expect(bathroomTypeRepo.find).toHaveBeenCalledWith({
        where: { isDefault: false },
      });
    });

    it('createBathroomType: should throw if exists', async () => {
      bathroomTypeRepo.exists.mockResolvedValue(true);
      await expect(
        service.createBathroomType({ name: 'S' } as any),
      ).rejects.toThrow('Bathroom Type Already Exist');
    });

    it('createBathroomType: should save if not exists', async () => {
      bathroomTypeRepo.exists.mockResolvedValue(false);
      await service.createBathroomType({ name: 'S' } as any);
      expect(bathroomTypeRepo.save).toHaveBeenCalledWith({ name: 'S' });
    });
  });

  // --- Room Types ---
  describe('Room Types', () => {
    it('getRoomType: should find room types', async () => {
      roomTypeRepo.find.mockResolvedValue([{ name: 'Single' }]);
      await service.getRoomType(true);
      expect(roomTypeRepo.find).toHaveBeenCalledWith({
        where: { isDefault: true },
      });
    });

    it('createRoomType: should throw if exists', async () => {
      roomTypeRepo.exists.mockResolvedValue(true);
      await expect(
        service.createRoomType({ name: 'S' } as any),
      ).rejects.toThrow('Room Type Already Exist');
    });

    it('createRoomType: should save if not exists', async () => {
      roomTypeRepo.exists.mockResolvedValue(false);
      await service.createRoomType({ name: 'S' } as any);
      expect(roomTypeRepo.save).toHaveBeenCalledWith({ name: 'S' });
    });
  });

  // --- Accommodation Types ---
  describe('Accommodation Types', () => {
    it('getAccommodationType: should find accommodation types ordered by sortNumber', async () => {
      accommodationTypeRepo.find.mockResolvedValue([{ name: 'Homestay' }]);
      await service.getAccommodationType(true);
      expect(accommodationTypeRepo.find).toHaveBeenCalledWith({
        where: { isDefault: true },
        order: { sortNumber: 'ASC' },
      });
    });

    it('createAccommodationType: should throw if exists', async () => {
      accommodationTypeRepo.exists.mockResolvedValue(true);
      await expect(
        service.createAccommodationType({ name: 'H' } as any),
      ).rejects.toThrow('Accommodation Type Already Exist');
    });

    it('createAccommodationType: should save if not exists', async () => {
      accommodationTypeRepo.exists.mockResolvedValue(false);
      await service.createAccommodationType({ name: 'H' } as any);
      expect(accommodationTypeRepo.save).toHaveBeenCalledWith({ name: 'H' });
    });
  });

  // --- Validation Helpers ---
  describe('Validation helpers', () => {
    it('validateRoomTypeExists: should throw if not exists', async () => {
      roomTypeRepo.exists.mockResolvedValue(false);
      await expect(service.validateRoomTypeExists('1')).rejects.toThrow(
        'Room Type Not Exist',
      );
    });

    it('validateRoomTypeExists: should not throw if exists', async () => {
      roomTypeRepo.exists.mockResolvedValue(true);
      await expect(service.validateRoomTypeExists('1')).resolves.not.toThrow();
    });

    it('validateBathroomTypeExists: should throw if not exists', async () => {
      bathroomTypeRepo.exists.mockResolvedValue(false);
      await expect(service.validateBathroomTypeExists('1')).rejects.toThrow(
        'Bathroom Type Not Exist',
      );
    });

    it('validateAccommodationTypeExists: should throw if not exists', async () => {
      accommodationTypeRepo.exists.mockResolvedValue(false);
      await expect(
        service.validateAccommodationTypeExists('1'),
      ).rejects.toThrow('Accommodation Type Not Exist');
    });
  });
});
