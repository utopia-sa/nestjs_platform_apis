import { Test, TestingModule } from '@nestjs/testing';
import { PackageMutationService } from './package-mutation.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { PackageEntity } from '../entities/package.entity';
import { PackageDurationMapEntity } from '../entities/package-duration-map.entity';
import { CourseEntity } from '../../course/course.entity';
import { AccommodationEntity } from '../../accommodation/accommodation.entity';
import { AirportTransferFeeEntity } from '../../institute-branch-fee/airport-transfer/air-port-fee.entity';
import { TravelInsuranceFeeEntity } from '../../institute-branch-fee/travel-insurance/travel-insurance-fee.entity';
import { HttpException, HttpStatus } from '@nestjs/common';

describe('PackageMutationService', () => {
  let service: PackageMutationService;
  let packageRepo: any;
  let courseRepo: any;
  let packageDurationMapRepo: any;

  beforeEach(async () => {
    const mockRepo = {
      findOne: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
      softDelete: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PackageMutationService,
        {
          provide: getRepositoryToken(PackageEntity),
          useValue: { ...mockRepo },
        },
        {
          provide: getRepositoryToken(PackageDurationMapEntity),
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

    service = module.get<PackageMutationService>(PackageMutationService);
    packageRepo = module.get(getRepositoryToken(PackageEntity));
    courseRepo = module.get(getRepositoryToken(CourseEntity));
    packageDurationMapRepo = module.get(
      getRepositoryToken(PackageDurationMapEntity),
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

  describe('createPackage', () => {
    it('should throw if course is not found', async () => {
      courseRepo.findOne.mockResolvedValue(null);

      await expect(
        service.createPackage({ courseId: 'crs-1' } as any),
      ).rejects.toThrow(
        new HttpException('courses not found', HttpStatus.NOT_FOUND),
      );
    });

    it('should throw an error if packageCourseFees reference invalid course fees', async () => {
      const mockCourse = { id: 'crs-1', fees: [{ id: 'fee-1' }] };
      courseRepo.findOne.mockResolvedValue(mockCourse);

      const mockPayload: any = {
        courseId: 'crs-1',
        packageCourseFees: [{ courseFeeId: 'invalid-fee-99' }],
      };

      await expect(service.createPackage(mockPayload)).rejects.toThrow(
        'Invalid course IDs in package Fee: invalid-fee-99',
      );
    });

    it('should create and save a new package', async () => {
      const mockCourse = { id: 'crs-1', fees: [{ id: 'fee-1' }] };
      courseRepo.findOne.mockResolvedValue(mockCourse);

      const mockPayload: any = {
        courseId: 'crs-1',
        packageCourseFees: [{ courseFeeId: 'fee-1', durationId: 'dur-1' }],
      };

      packageDurationMapRepo.create.mockReturnValue({ isMapEntity: true });
      packageRepo.create.mockReturnValue({ id: 'pkg-1', isPkg: true });
      packageRepo.save.mockResolvedValue({ id: 'pkg-1', isPkg: true });

      const result = await service.createPackage(mockPayload);

      expect(packageDurationMapRepo.create).toHaveBeenCalledWith({
        courseFee: { id: 'fee-1' },
        duration: { id: 'dur-1' },
      });
      expect(packageRepo.create).toHaveBeenCalled();
      expect(packageRepo.save).toHaveBeenCalled();
      expect(result.id).toBe('pkg-1');
    });
  });

  describe('visibilityToggle', () => {
    it('should throw if package not found', async () => {
      packageRepo.findOne.mockResolvedValue(null);
      await expect(service.visibilityToggle('invalid')).rejects.toThrow(
        new HttpException('package not found', HttpStatus.NOT_FOUND),
      );
    });

    it('should toggle visibility and save', async () => {
      const mockPkg = { id: 'pkg-1', visibility: true };
      packageRepo.findOne.mockResolvedValue(mockPkg);
      packageRepo.save.mockImplementation(async (pkg) => pkg);

      const result = await service.visibilityToggle('pkg-1');

      expect(result.visibility).toBe(false);
      expect(packageRepo.save).toHaveBeenCalledWith({
        id: 'pkg-1',
        visibility: false,
      });
    });
  });

  describe('remove', () => {
    it('should soft delete the package', async () => {
      packageRepo.findOne.mockResolvedValue({ id: 'pkg-1' });

      await service.remove('pkg-1');

      expect(packageRepo.softDelete).toHaveBeenCalledWith({ id: 'pkg-1' });
    });
  });
});
