import { Test, TestingModule } from '@nestjs/testing';
import { InstituteBranchHandlerService } from './institute-branch-handler.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { InstituteBranchesEntity } from '../../institute-branch/institute-branch.entity';
import { HttpException, HttpStatus } from '@nestjs/common';
import * as validator from 'class-validator';
import * as transformer from 'class-transformer';

jest.spyOn(validator, 'validateSync');
jest.spyOn(transformer, 'plainToInstance');

describe('InstituteBranchHandlerService', () => {
  let service: InstituteBranchHandlerService;
  let branchRepo: any;

  beforeEach(async () => {
    const mockBranchRepo = {
      create: jest
        .fn()
        .mockImplementation((dto) => ({ ...dto, isEntity: true })),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InstituteBranchHandlerService,
        {
          provide: getRepositoryToken(InstituteBranchesEntity),
          useValue: mockBranchRepo,
        },
      ],
    }).compile();

    service = module.get<InstituteBranchHandlerService>(
      InstituteBranchHandlerService,
    );
    branchRepo = module.get(getRepositoryToken(InstituteBranchesEntity));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('handleCreatingBranches', () => {
    it('should validate and create new branches', () => {
      (validator.validateSync as jest.Mock).mockReturnValue([]);
      (transformer.plainToInstance as jest.Mock).mockReturnValue({});

      const newBranches = [{ cityId: 'city-1', name: 'Branch 1' }] as any[];
      const result = service.handleCreatingBranches(newBranches);

      expect(branchRepo.create).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'Branch 1', city: { id: 'city-1' } }),
      );
      expect(result).toHaveLength(1);
    });

    it('should throw if validation fails', () => {
      (transformer.plainToInstance as jest.Mock).mockReturnValue({});
      (validator.validateSync as jest.Mock).mockReturnValue([
        { constraints: { isString: 'Name must be string' } },
      ]);

      const newBranches = [{ name: 123 }] as any[];

      expect(() => service.handleCreatingBranches(newBranches)).toThrow(
        new HttpException(['Name must be string'], HttpStatus.BAD_REQUEST),
      );
    });
  });

  describe('handleUpdatingBranches', () => {
    it('should merge update DTOs into existing branch records', () => {
      const existing = [
        { id: 'b-1', name: 'Old', city: { id: 'c-old' } },
      ] as any[];
      const updates = [{ id: 'b-1', name: 'New', cityId: 'c-new' }] as any[];

      const { notTouchedBranches, updatedRecords } =
        service.handleUpdatingBranches(updates, existing);

      expect(notTouchedBranches).toHaveLength(0);
      expect(updatedRecords).toHaveLength(1);
      expect(updatedRecords[0].name).toBe('New');
      expect(updatedRecords[0].city.id).toBe('c-new');
    });

    it('should return untouched branches', () => {
      const existing = [
        { id: 'b-1', name: 'Old', city: { id: 'c-old' } },
      ] as any[];
      const { notTouchedBranches, updatedRecords } =
        service.handleUpdatingBranches([], existing);

      expect(notTouchedBranches).toHaveLength(1);
      expect(updatedRecords).toHaveLength(0);
    });
  });

  describe('splitBranchesToExistAndNotExist', () => {
    it('should split branches into new and existing by ID', () => {
      const input = [{ id: '1' }, { name: 'new' }] as any[];
      const { newBranches, existingBranches } =
        service.splitBranchesToExistAndNotExist(input);

      expect(newBranches).toHaveLength(1);
      expect(existingBranches).toHaveLength(1);
      expect(existingBranches[0].id).toBe('1');
    });
  });

  describe('handleBranches', () => {
    it('should create new entities for missing IDs and merge existing IDs', () => {
      const institute = {
        id: 'inst-1',
        branches: [{ id: 'b-1', name: 'Old' }],
      } as any;
      const branches = [
        { id: 'b-1', name: 'Updated' },
        { name: 'New' },
      ] as any[];

      const result = service.handleBranches(institute, branches);

      expect(branchRepo.create).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'New', institute: { id: 'inst-1' } }),
      );
      // One new + one updated
      expect(result).toHaveLength(2);
      expect(result.find((b) => b.id === 'b-1')?.name).toBe('Updated');
    });
  });
});
