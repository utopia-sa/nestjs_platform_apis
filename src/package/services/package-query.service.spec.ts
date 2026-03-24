import { Test, TestingModule } from '@nestjs/testing';
import { PackageQueryService } from './package-query.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { PackageEntity } from '../entities/package.entity';
import { PackageDurationEntity } from '../entities/package-duration.entity';
import { CourseEntity } from '../../course/course.entity';
import { AccommodationEntity } from '../../accommodation/accommodation.entity';
import { AirportTransferFeeEntity } from '../../institute-branch-fee/airport-transfer/air-port-fee.entity';
import { TravelInsuranceFeeEntity } from '../../institute-branch-fee/travel-insurance/travel-insurance-fee.entity';
import { PaginationResponseDto } from '../../common/dto/pagination-response.dto';
import { HttpException, HttpStatus } from '@nestjs/common';

describe('PackageQueryService', () => {
  let service: PackageQueryService;
  let packageRepo: any;
  let courseRepo: any;
  let packageDurationRepo: any;

  beforeEach(async () => {
    const mockRepo = {
      findAndCount: jest.fn(),
      findOne: jest.fn(),
      find: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PackageQueryService,
        {
          provide: getRepositoryToken(PackageEntity),
          useValue: { ...mockRepo },
        },
        {
          provide: getRepositoryToken(PackageDurationEntity),
          useValue: { ...mockRepo },
        },
        {
          provide: getRepositoryToken(CourseEntity),
          useValue: { ...mockRepo },
        },
        {
          provide: getRepositoryToken(AccommodationEntity),
          useValue: { ...mockRepo },
        },
        {
          provide: getRepositoryToken(AirportTransferFeeEntity),
          useValue: { ...mockRepo },
        },
        {
          provide: getRepositoryToken(TravelInsuranceFeeEntity),
          useValue: { ...mockRepo },
        },
      ],
    }).compile();

    service = module.get<PackageQueryService>(PackageQueryService);
    packageRepo = module.get(getRepositoryToken(PackageEntity));
    courseRepo = module.get(getRepositoryToken(CourseEntity));
    packageDurationRepo = module.get(getRepositoryToken(PackageDurationEntity));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('findAll', () => {
    it('should return a PaginationResponseDto', async () => {
      packageRepo.findAndCount.mockResolvedValue([[{ id: 'pkg-1' }], 1]);

      const result = await service.findAll(10, 1, true);

      expect(packageRepo.findAndCount).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { visibility: true },
          take: 10,
          skip: 0,
        }),
      );
      expect(result).toBeInstanceOf(PaginationResponseDto);
      expect(result.data).toHaveLength(1);
      expect(result.totalCount).toBe(1);
    });
  });

  describe('findOne', () => {
    it('should throw an HttpException if package not found', async () => {
      packageRepo.findOne.mockResolvedValue(null);

      await expect(service.findOne('invalid')).rejects.toThrow(
        new HttpException('Package not found', HttpStatus.NOT_FOUND),
      );
    });

    it('should return the sorted package if found', async () => {
      const mockPkg = {
        id: 'pkg-1',
        course: {
          instituteBranch: {
            assets: [{ sortableKey: 'b' }, { sortableKey: 'a' }],
          },
        },
      };
      packageRepo.findOne.mockResolvedValue(mockPkg);

      const result = await service.findOne('pkg-1');

      expect(result.id).toBe('pkg-1');
      expect(result.course.instituteBranch.assets[0].sortableKey).toBe('a');
      expect(result.course.instituteBranch.assets[1].sortableKey).toBe('b');
    });
  });

  describe('getPackageDurationForCourse', () => {
    it('should throw an error if the course is not found', async () => {
      courseRepo.findOne.mockResolvedValue(null);

      await expect(
        service.getPackageDurationForCourse('crs-1'),
      ).rejects.toThrow(
        new HttpException('Course not found', HttpStatus.NOT_FOUND),
      );
    });

    it('should throw an error if the course has no fees', async () => {
      courseRepo.findOne.mockResolvedValue({ id: 'crs-1', fees: [] });

      await expect(
        service.getPackageDurationForCourse('crs-1'),
      ).rejects.toThrow(
        new HttpException('Course Fee not exist', HttpStatus.NOT_FOUND),
      );
    });

    it('should map durations against course fees', async () => {
      const mockCourse = {
        id: 'crs-1',
        fees: [
          {
            id: 'fee-1',
            fromWeeks: 1,
            toWeeks: 4,
            amount: 100,
            currency: { code: 'USD' },
          },
          {
            id: 'fee-2',
            fromWeeks: 5,
            toWeeks: 8,
            amount: 90,
            currency: { code: 'USD' },
          },
        ],
      };
      courseRepo.findOne.mockResolvedValue(mockCourse);

      const mockDurations = [
        { id: 'dur-1', name: '1 Week', toWeek: 1 },
        { id: 'dur-2', name: '6 Weeks', toWeek: 6 },
        { id: 'dur-3', name: '10 Weeks', toWeek: 10 }, // No exact match, falls back to highest valid fee (toWeek 8)
      ];
      packageDurationRepo.find.mockResolvedValue(mockDurations);

      const result = await service.getPackageDurationForCourse('crs-1');

      expect(result).toHaveLength(3);
      // duration 1 -> matches fee-1 (amount 100) -> 1 week = 100
      expect(result[0].price).toBe(100);
      expect(result[0].feeId).toBe('fee-1');

      // duration 2 -> matches fee-2 (amount 90) -> 6 weeks = 6*90 = 540
      expect(result[1].price).toBe(540);
      expect(result[1].feeId).toBe('fee-2');

      // duration 3 -> matches highest lower fee? The logic says: `toWeeks <= duration.toWeek`. fee-2 fits this (8 <= 10). Amount 90.
      expect(result[2].price).toBe(900); // 10 * 90
      expect(result[2].feeId).toBe('fee-2');
    });
  });

  describe('checkEntityExists', () => {
    it('should check if entity exists and throw if not', async () => {
      const mockRepo = { findOne: jest.fn().mockResolvedValue(null) } as any;

      await expect(
        service.checkEntityExists(mockRepo, 'id-1', 'Not Found'),
      ).rejects.toThrow(new HttpException('Not Found', HttpStatus.NOT_FOUND));
    });
  });
});
