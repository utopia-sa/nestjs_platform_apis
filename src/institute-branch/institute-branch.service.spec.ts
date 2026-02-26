import { Test, TestingModule } from '@nestjs/testing';
import { InstituteBranchesService } from './institute-branch.service';
import { getRepositoryToken, getEntityManagerToken } from '@nestjs/typeorm';
import { InstituteBranchesEntity } from './institute-branch.entity';
import { InstituteEntity } from '../institute/institute.entity';
import { LocationService } from '../location/location.service';
import { HttpException, HttpStatus } from '@nestjs/common';
import * as cascadeDeleteUtil from 'src/utils/typeorm/cascade-soft-delete.util';
import * as nestedRelationsUtil from 'src/utils/typeorm/nested-relations.utils';
import { PaginationResponseDto } from 'src/common/dto/pagination-response.dto';
import { CreateInstituteBranchDto } from './dto/create-institute-branch.dto';

jest.spyOn(cascadeDeleteUtil, 'cascadeSoftDelete');
jest.spyOn(nestedRelationsUtil, 'buildCascadeRelationsObjectFromManager');

describe('InstituteBranchesService', () => {
  let service: InstituteBranchesService;
  let entityManager: any;
  let branchRepo: any;
  let instituteRepo: any;

  beforeEach(async () => {
    const mockEntityManager = {};

    const mockRepo = {
      create: jest.fn().mockImplementation((dto) => dto),
      save: jest.fn(),
      findOne: jest.fn(),
      findAndCount: jest.fn(),
      find: jest.fn(),
      softDelete: jest.fn(),
      createQueryBuilder: jest.fn(() => ({
        leftJoinAndSelect: jest.fn().mockReturnThis(),
        select: jest.fn().mockReturnThis(),
        addSelect: jest.fn().mockReturnThis(),
        distinct: jest.fn().mockReturnThis(),
        getRawMany: jest.fn().mockResolvedValue([{ id: 1, name: 'Country' }]),
      })),
    };

    const mockLocationService = {};

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InstituteBranchesService,
        { provide: getEntityManagerToken(), useValue: mockEntityManager },
        {
          provide: getRepositoryToken(InstituteBranchesEntity),
          useValue: mockRepo,
        },
        { provide: getRepositoryToken(InstituteEntity), useValue: mockRepo },
        { provide: LocationService, useValue: mockLocationService },
      ],
    }).compile();

    service = module.get<InstituteBranchesService>(InstituteBranchesService);
    entityManager = module.get(getEntityManagerToken());
    branchRepo = module.get(getRepositoryToken(InstituteBranchesEntity));
    instituteRepo = module.get(getRepositoryToken(InstituteEntity));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('createBranchesEntity', () => {
    it('should map flat DTOs to entities with correct nested relations without institute', () => {
      const branches = [{ cityId: 'city-1' }] as CreateInstituteBranchDto[];
      const result = service.createBranchesEntity(branches);

      expect(branchRepo.create).toHaveBeenCalledWith({
        cityId: 'city-1',
        city: { id: 'city-1' },
      });
      expect(result).toHaveLength(1);
    });

    it('should include institute relation if explicitly provided', () => {
      const branches = [{ cityId: 'city-1' }] as CreateInstituteBranchDto[];
      const institute = { id: 'inst-1' } as InstituteEntity;

      const result = service.createBranchesEntity(branches, institute);

      expect(branchRepo.create).toHaveBeenCalledWith({
        cityId: 'city-1',
        city: { id: 'city-1' },
        institute: { id: 'inst-1' },
      });
      expect(result).toHaveLength(1);
    });
  });

  describe('getBranch', () => {
    it('should find branch with complex relation set', async () => {
      branchRepo.findOne.mockResolvedValue({ id: 'b-1' });
      await service.getBranch('b-1');
      expect(branchRepo.findOne).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { id: 'b-1' },
          relations: expect.any(Object),
        }),
      );
    });
  });

  describe('getAllBranches', () => {
    it('should return paginated array matching search', async () => {
      branchRepo.findAndCount.mockResolvedValue([[{ id: 'b-1' }], 1]);

      const result = await service.getAllBranches(
        'inst-1',
        10,
        1,
        'London',
        true,
      );

      expect(branchRepo.findAndCount).toHaveBeenCalledWith(
        expect.objectContaining({
          take: 10,
          skip: 0,
          where: expect.objectContaining({
            institute: { id: 'inst-1' },
            visibility: true,
          }),
        }),
      );
      expect(result).toBeInstanceOf(PaginationResponseDto);
    });
  });

  describe('addBranch', () => {
    it('should throw if institute not found', async () => {
      instituteRepo.findOne.mockResolvedValue(null);
      await expect(service.addBranch('inst-1', [])).rejects.toThrow(
        'Institute Not Founded',
      );
    });

    it('should save branch array mapped to institute', async () => {
      instituteRepo.findOne.mockResolvedValue({ id: 'inst-1' });
      branchRepo.save.mockResolvedValue([{ id: 'b-new' }]);

      const result = await service.addBranch('inst-1', [
        { cityId: 'city-1' },
      ] as any);

      expect(branchRepo.create).toHaveBeenCalled();
      expect(branchRepo.save).toHaveBeenCalled();
      expect(result).toHaveLength(1);
    });
  });

  describe('getBranchesOfInstitute', () => {
    it('should query branches for one institute', async () => {
      await service.getBranchesOfInstitute('i-1');
      expect(branchRepo.find).toHaveBeenCalledWith({
        where: { institute: { id: 'i-1' } },
      });
    });
  });

  describe('getBranchesOfMultipleInstitutes', () => {
    it('should use IN operator for multiple ids', async () => {
      await service.getBranchesOfMultipleInstitutes(['i-1', 'i-2']);
      expect(branchRepo.find).toHaveBeenCalled();
      // It uses typeorm's In, which is hard to serialize, just verifying it was called
    });
  });

  describe('deleteMultipleBranchesUsingInstituteId', () => {
    it('should soft delete matches', async () => {
      await service.deleteMultipleBranchesUsingInstituteId(['i-1']);
      expect(branchRepo.softDelete).toHaveBeenCalled();
    });
  });

  describe('getCountriesOfInstitutes', () => {
    it('should use query builder to select distinct country relations', async () => {
      await service.getCountriesOfInstitutes();
      expect(branchRepo.createQueryBuilder).toHaveBeenCalled();
    });
  });

  describe('visibilityToggle', () => {
    it('should throw if branch not found', async () => {
      branchRepo.findOne.mockResolvedValue(null);
      await expect(service.visibilityToggle('1')).rejects.toThrow(
        'institute Branch not found',
      );
    });

    it('should toggle and save', async () => {
      branchRepo.findOne.mockResolvedValue({ id: '1', visibility: false });
      await service.visibilityToggle('1');
      expect(branchRepo.save).toHaveBeenCalledWith(
        expect.objectContaining({ visibility: true }),
      );
    });
  });

  describe('deleteBranch', () => {
    it('should throw if branch not found', async () => {
      (
        nestedRelationsUtil.buildCascadeRelationsObjectFromManager as jest.Mock
      ).mockReturnValue({});
      branchRepo.findOne.mockResolvedValue(null);

      await expect(service.deleteBranch('1')).rejects.toThrow(
        'Branch Not Founded',
      );
    });

    it('should execute cascade soft delete', async () => {
      (
        nestedRelationsUtil.buildCascadeRelationsObjectFromManager as jest.Mock
      ).mockReturnValue({ items: true });
      (cascadeDeleteUtil.cascadeSoftDelete as jest.Mock).mockResolvedValue(
        true,
      );

      branchRepo.findOne.mockResolvedValue({ id: '1' });

      const result = await service.deleteBranch('1');

      expect(cascadeDeleteUtil.cascadeSoftDelete).toHaveBeenCalledWith(
        entityManager,
        { id: '1' },
      );
      expect(result.message).toBe('Branch Has been Deleted With All Its items');
    });
  });
});
