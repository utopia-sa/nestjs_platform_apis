import { Test, TestingModule } from '@nestjs/testing';
import { AccommodationService } from './accommodation.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AccommodationEntity } from '../accommodation.entity';
import { AccommodationSubTypeService } from './accommodation-sub-type.service';
import { AccommodationFeeService } from './accommodation-fee.service';
import { HttpException, HttpStatus } from '@nestjs/common';
import { PaginationResponseDto } from '../../common/dto/pagination-response.dto';

describe('AccommodationService', () => {
  let service: AccommodationService;
  let accommodationRepo: any;
  let subTypeService: any;
  let feeService: any;

  beforeEach(async () => {
    const mockRepo = {
      findAndCount: jest.fn(),
      findOne: jest.fn(),
      create: jest.fn().mockImplementation((dto) => dto),
      save: jest.fn().mockImplementation(async (e) => e),
      exists: jest.fn(),
      softDelete: jest.fn(),
    };

    const mockSubTypeService = {
      validateRoomTypeExists: jest.fn(),
      validateBathroomTypeExists: jest.fn(),
      validateAccommodationTypeExists: jest.fn(),
    };

    const mockFeeService = {
      createFeeEntities: jest.fn(),
      prepareUpdatedFees: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AccommodationService,
        {
          provide: getRepositoryToken(AccommodationEntity),
          useValue: mockRepo,
        },
        { provide: AccommodationSubTypeService, useValue: mockSubTypeService },
        { provide: AccommodationFeeService, useValue: mockFeeService },
      ],
    }).compile();

    service = module.get<AccommodationService>(AccommodationService);
    accommodationRepo = module.get(getRepositoryToken(AccommodationEntity));
    subTypeService = module.get(AccommodationSubTypeService);
    feeService = module.get(AccommodationFeeService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('getAccommodationOfInstitute', () => {
    it('should return paginated accommodations', async () => {
      accommodationRepo.findAndCount.mockResolvedValue([[{ id: 'acc-1' }], 1]);

      const result = await service.getAccommodationOfInstitute(
        'branch-1',
        10,
        1,
      );

      expect(accommodationRepo.findAndCount).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { instituteBranch: { id: 'branch-1' }, visibility: undefined },
        }),
      );
      expect(result).toBeInstanceOf(PaginationResponseDto);
      expect(result.totalCount).toBe(1);
    });
  });

  describe('getAccommodationById', () => {
    it('should throw if id not provided', async () => {
      await expect(service.getAccommodationById('')).rejects.toThrow(
        new HttpException('accommodation Id Not Found', HttpStatus.NOT_FOUND),
      );
    });

    it('should find one by id', async () => {
      accommodationRepo.findOne.mockResolvedValue({ id: 'acc-1' });
      const result = (await service.getAccommodationById('acc-1')) as any;
      expect(result.id).toBe('acc-1');
    });
  });

  describe('createAccommodation', () => {
    it('should validate sub-types and create accommodation', async () => {
      feeService.createFeeEntities.mockReturnValue([{ amount: 100 }]);

      const dto: any = {
        roomTypeId: 'r-1',
        bathroomTypeId: 'b-1',
        instituteBranchId: 'branch-1',
        accommodationTypeId: 'a-1',
        dietTypeId: 'd-1',
        fees: [{}],
        depositFee: { amount: 50, currencyId: 'cur-1' },
      };

      const result = (await service.createAccommodation(dto)) as any;
      expect(subTypeService.validateRoomTypeExists).toHaveBeenCalledWith('r-1');
      expect(subTypeService.validateBathroomTypeExists).toHaveBeenCalledWith(
        'b-1',
      );
      expect(
        subTypeService.validateAccommodationTypeExists,
      ).toHaveBeenCalledWith('a-1');
      expect(accommodationRepo.create).toHaveBeenCalledWith(
        expect.objectContaining({ bathroomType: { id: 'b-1' } }),
      );
      expect(result.depositFee.amount).toBe(50);
    });
  });

  describe('updateAccommodation', () => {
    it('should throw if accommodation not found', async () => {
      accommodationRepo.findOne.mockResolvedValue(null);
      await expect(
        service.updateAccommodation('acc-1', {} as any),
      ).rejects.toThrow('accommodation not found');
    });

    it('should prepare entity and fees then save', async () => {
      accommodationRepo.findOne.mockResolvedValue({ id: 'acc-1', fees: [] });
      feeService.prepareUpdatedFees.mockReturnValue([{ updated: true }]);

      const dto: any = { roomTypeId: 'r-new' };
      const result = (await service.updateAccommodation('acc-1', dto)) as any;
      expect(feeService.prepareUpdatedFees).toHaveBeenCalled();
      expect(accommodationRepo.save).toHaveBeenCalled();
      expect(result.fees[0].updated).toBe(true);
      expect(result.roomType.id).toBe('r-new');
    });
  });

  describe('visibilityToggle', () => {
    it('should throw if not found', async () => {
      accommodationRepo.findOne.mockResolvedValue(null);
      await expect(service.visibilityToggle('acc-1')).rejects.toThrow(
        'Accommodation not found',
      );
    });

    it('should toggle visibility and save', async () => {
      accommodationRepo.findOne.mockResolvedValue({
        id: 'acc-1',
        visibility: false,
      });
      const result = (await service.visibilityToggle('acc-1')) as any;
      expect(result.visibility).toBe(true);
    });
  });

  describe('deleteAccommodation', () => {
    it('should throw if not found', async () => {
      accommodationRepo.exists.mockResolvedValue(false);
      await expect(service.deleteAccommodation('acc-1')).rejects.toThrow(
        'Accommodation not found',
      );
    });

    it('should soft delete', async () => {
      accommodationRepo.exists.mockResolvedValue(true);
      await service.deleteAccommodation('acc-1');
      expect(accommodationRepo.softDelete).toHaveBeenCalledWith({
        id: 'acc-1',
      });
    });
  });
});
