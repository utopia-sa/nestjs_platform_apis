import { Test, TestingModule } from '@nestjs/testing';
import { InstituteService } from './institute.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { InstituteEntity } from './institute.entity';
import { InstituteBranchesEntity } from '../institute-branch/institute-branch.entity';
import { ZohoService } from '../zoho/zoho.service';
import { InstituteBranchesService } from '../institute-branch/institute-branch.service';
import { UploadAssetsService } from 'src/upload-assets/upload-assets.service';
import { InstituteBranchHandlerService } from './services/institute-branch-handler.service';
import { HttpException, HttpStatus } from '@nestjs/common';
import * as validationUtil from '../utils/check-partial-update.util';

jest.spyOn(validationUtil, 'checkUpdateBody');

describe('InstituteService', () => {
  let service: InstituteService;
  let instituteRepo: any;
  let branchRepo: any;
  let zohoService: any;
  let branchesService: any;
  let uploadAssetsService: any;
  let branchHandlerService: any;

  beforeEach(async () => {
    const mockRepo = {
      findOne: jest.fn(),
      findAndCount: jest.fn(),
      find: jest.fn(),
      create: jest.fn().mockImplementation((dto) => dto),
      save: jest.fn().mockImplementation(async (e) => e),
      update: jest.fn(),
      softDelete: jest.fn(),
    };

    const mockZohoService = {
      createAccount: jest.fn(),
    };

    const mockBranchesService = {
      createBranchesEntity: jest.fn(),
      deleteMultipleBranchesUsingInstituteId: jest.fn(),
    };

    const mockUploadAssetsService = {
      uploadInstituteLogo: jest.fn(),
    };

    const mockBranchHandlerService = {
      splitBranchesToExistAndNotExist: jest.fn(),
      handleCreatingBranches: jest.fn(),
      handleUpdatingBranches: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InstituteService,
        { provide: getRepositoryToken(InstituteEntity), useValue: mockRepo },
        {
          provide: getRepositoryToken(InstituteBranchesEntity),
          useValue: mockRepo,
        },
        { provide: ZohoService, useValue: mockZohoService },
        { provide: InstituteBranchesService, useValue: mockBranchesService },
        { provide: UploadAssetsService, useValue: mockUploadAssetsService },
        {
          provide: InstituteBranchHandlerService,
          useValue: mockBranchHandlerService,
        },
      ],
    }).compile();

    service = module.get<InstituteService>(InstituteService);
    instituteRepo = module.get(getRepositoryToken(InstituteEntity));
    branchRepo = module.get(getRepositoryToken(InstituteBranchesEntity));
    zohoService = module.get(ZohoService);
    branchesService = module.get(InstituteBranchesService);
    uploadAssetsService = module.get(UploadAssetsService);
    branchHandlerService = module.get(InstituteBranchHandlerService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('getInstituteWithNameEvenIfDeleted', () => {
    it('should query with withDeleted: true', async () => {
      instituteRepo.findOne.mockResolvedValue({ id: 'inst-1' });
      await service.getInstituteWithNameEvenIfDeleted('Test');
      expect(instituteRepo.findOne).toHaveBeenCalledWith({
        where: { name: 'Test' },
        withDeleted: true,
      });
    });
  });

  describe('logoChecker', () => {
    it('should throw if mimetype is not SVG', () => {
      expect(() =>
        service.logoChecker({ mimetype: 'image/png' } as any),
      ).toThrow('Only SVG files are allowed!');
    });

    it('should pass if SVG', () => {
      expect(() =>
        service.logoChecker({ mimetype: 'image/svg+xml' } as any),
      ).not.toThrow();
    });
  });

  describe('uploadLogo', () => {
    it('should throw if logo is null', async () => {
      await expect(service.uploadLogo('1', null as any)).rejects.toThrow(
        'logo not exist',
      );
    });

    it('should throw if institute not found', async () => {
      instituteRepo.findOne.mockResolvedValue(null);
      await expect(service.uploadLogo('1', {} as any)).rejects.toThrow(
        'the institute is not exist',
      );
    });

    it('should upload via uploadAssetsService and update repository', async () => {
      instituteRepo.findOne.mockResolvedValue({ id: 'inst-1', name: 'Test' });
      uploadAssetsService.uploadInstituteLogo.mockResolvedValue({
        url: 'http://logo.svg',
      });
      instituteRepo.update.mockResolvedValue({ affected: 1 });

      await service.uploadLogo('inst-1', {} as any);

      expect(uploadAssetsService.uploadInstituteLogo).toHaveBeenCalled();
      expect(instituteRepo.update).toHaveBeenCalledWith(
        { id: 'inst-1' },
        { logoUrl: 'http://logo.svg' },
      );
    });
  });

  describe('createInstitute', () => {
    it('should handle conflict if active institute exists', async () => {
      instituteRepo.findOne.mockResolvedValue({ id: '1', name: 'Test' }); // active institute
      await expect(
        service.createInstitute({ name: 'Test' } as any, { id: 'u-1' } as any),
      ).rejects.toThrow(
        new HttpException(
          'Institute with this name already exists',
          HttpStatus.CONFLICT,
        ),
      );
    });

    it('should restore deleted institute if exist and create Zoho account', async () => {
      const mockDeleted = { id: '1', name: 'Test', deletedDate: new Date() };
      instituteRepo.findOne.mockResolvedValue(mockDeleted);

      await service.createInstitute(
        { name: 'Test' } as any,
        { id: 'u-1' } as any,
      );

      expect(instituteRepo.create).toHaveBeenCalledWith(
        expect.objectContaining({ deletedDate: null, owner: { id: 'u-1' } }),
      );
      expect(instituteRepo.save).toHaveBeenCalled();
      expect(zohoService.createAccount).toHaveBeenCalled();
    });

    it('should create new institute with branches if provided', async () => {
      instituteRepo.findOne.mockResolvedValue(null);
      branchesService.createBranchesEntity.mockReturnValue([{ id: 'b-1' }]);

      const result = await service.createInstitute(
        { name: 'Test', branches: [{}] } as any,
        { id: 'u-1' } as any,
      );

      expect(branchesService.createBranchesEntity).toHaveBeenCalled();
      expect(instituteRepo.create).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'Test', branches: [{ id: 'b-1' }] }),
      );
      expect(zohoService.createAccount).toHaveBeenCalled();
      expect(result.name).toBe('Test');
    });
  });

  describe('getInstitutes', () => {
    it('should throw if offset is 0', async () => {
      await expect(service.getInstitutes(10, 0)).rejects.toThrow(
        'Offset must start with one',
      );
    });

    it('should return paginated array', async () => {
      instituteRepo.findAndCount.mockResolvedValue([[{ id: '1' }], 1]);
      const result = await service.getInstitutes(10, 1);

      expect(instituteRepo.findAndCount).toHaveBeenCalledWith(
        expect.objectContaining({ take: 10, skip: 0 }),
      );
      expect(result.totalCount).toBe(1);
    });
  });

  describe('getInstituteById', () => {
    it('should find one by ID with relations', async () => {
      instituteRepo.findOne.mockResolvedValue({ id: '1' });
      await service.getInstituteById('1');
      expect(instituteRepo.findOne).toHaveBeenCalledWith(
        expect.objectContaining({ where: { id: '1' } }),
      );
    });
  });

  describe('deleteInstitute', () => {
    it('should throw if not found', async () => {
      instituteRepo.findOne.mockResolvedValue(null);
      await expect(service.deleteInstitute('1')).rejects.toThrow(
        'Institute not found',
      );
    });

    it('should soft delete', async () => {
      instituteRepo.findOne.mockResolvedValue({ id: '1' });
      await service.deleteInstitute('1');
      expect(instituteRepo.softDelete).toHaveBeenCalledWith('1');
    });
  });

  describe('deleteMultipleInstitutes', () => {
    it('should delete branch references then soft delete institutes', async () => {
      await service.deleteMultipleInstitutes({ ids: ['1', '2'] });
      expect(
        branchesService.deleteMultipleBranchesUsingInstituteId,
      ).toHaveBeenCalledWith(['1', '2']);
      expect(instituteRepo.softDelete).toHaveBeenCalledWith(['1', '2']);
    });
  });

  describe('getDeletedInstitutes', () => {
    it('should fine institutes with withDeleted true and Not IsNull deletedDate', async () => {
      instituteRepo.find.mockResolvedValue([{ id: '1' }]);
      const result = await service.getDeletedInstitutes();
      expect(instituteRepo.find).toHaveBeenCalledWith(
        expect.objectContaining({ withDeleted: true }),
      );
      expect(result).toHaveLength(1);
    });
  });

  describe('updateInstitute', () => {
    it('should throw if not found', async () => {
      (validationUtil.checkUpdateBody as jest.Mock).mockReturnValue(undefined);
      instituteRepo.findOne.mockResolvedValue(null);

      await expect(service.updateInstitute('1', {} as any)).rejects.toThrow(
        'Institute not found',
      );
    });

    it('should handle branches update logic via BranchHandlerService', async () => {
      instituteRepo.findOne.mockResolvedValue({ id: '1', branches: [] });

      branchHandlerService.splitBranchesToExistAndNotExist.mockReturnValue({
        newBranches: [{}],
        existingBranches: [],
      });
      branchHandlerService.handleCreatingBranches.mockReturnValue([
        { id: 'b-new' },
      ]);
      branchHandlerService.handleUpdatingBranches.mockReturnValue({
        notTouchedBranches: [],
        updatedRecords: [],
      });

      const result = await service.updateInstitute('1', {
        name: 'Test',
        branches: [{}],
      } as any);

      expect(
        branchHandlerService.splitBranchesToExistAndNotExist,
      ).toHaveBeenCalled();
      expect(instituteRepo.save).toHaveBeenCalled();
      expect(result.branches).toHaveLength(1);
      expect(result.name).toBe('Test');
    });

    it('should skip branch logic if branches not provided', async () => {
      instituteRepo.findOne.mockResolvedValue({ id: '1', branches: [] });
      await service.updateInstitute('1', { name: 'Test' } as any);

      expect(
        branchHandlerService.splitBranchesToExistAndNotExist,
      ).not.toHaveBeenCalled();
      expect(instituteRepo.save).toHaveBeenCalled();
    });
  });

  describe('getPartners', () => {
    it('should retrieve partners only', async () => {
      instituteRepo.find.mockResolvedValue([{ name: 'Partner 1' }]);
      await service.getPartners();
      expect(instituteRepo.find).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { type: 'PARTNER', visibility: true },
        }),
      );
    });
  });
});
