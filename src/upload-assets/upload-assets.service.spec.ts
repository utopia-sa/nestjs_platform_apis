import { Test, TestingModule } from '@nestjs/testing';
import { UploadAssetsService, STORAGE_PROVIDER } from './upload-assets.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AssetEntity } from './assets.entity';
import { AssetTypeEntity } from './asset-type.entity';
import { AssetTypeEnum } from './asset-type.enum';
import { HttpException, HttpStatus } from '@nestjs/common';
import { LexoRank } from '@dalet-oss/lexorank';

describe('UploadAssetsService', () => {
  let service: UploadAssetsService;
  let assetRepo: any;
  let assetTypeRepo: any;
  let assetProvider: any;

  beforeEach(async () => {
    const mockAssetRepo = {
      findOne: jest.fn(),
    };

    const mockAssetTypeRepo = {
      findOne: jest.fn(),
      count: jest.fn(),
    };

    const mockAssetProvider = {
      main: jest.fn(),
      mainMultiple: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UploadAssetsService,
        { provide: getRepositoryToken(AssetEntity), useValue: mockAssetRepo },
        {
          provide: getRepositoryToken(AssetTypeEntity),
          useValue: mockAssetTypeRepo,
        },
        { provide: STORAGE_PROVIDER, useValue: mockAssetProvider },
      ],
    }).compile();

    service = module.get<UploadAssetsService>(UploadAssetsService);
    assetRepo = module.get(getRepositoryToken(AssetEntity));
    assetTypeRepo = module.get(getRepositoryToken(AssetTypeEntity));
    assetProvider = module.get(STORAGE_PROVIDER);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('getAssetTypeByName', () => {
    it('should find asset type by enum name', async () => {
      assetTypeRepo.findOne.mockResolvedValue({ id: 'type-1' });
      await service.getAssetTypeByName(AssetTypeEnum.AVATAR);
      expect(assetTypeRepo.findOne).toHaveBeenCalledWith({
        where: { name: AssetTypeEnum.AVATAR },
      });
    });
  });

  describe('isTypeExist', () => {
    it('should return true if count is 1', async () => {
      assetTypeRepo.count.mockResolvedValue(1);
      const result = await service.isTypeExist('1');
      expect(result).toBe(true);
    });

    it('should return false if count is 0', async () => {
      assetTypeRepo.count.mockResolvedValue(0);
      const result = await service.isTypeExist('1');
      expect(result).toBe(false);
    });
  });

  describe('isAssetTypeNull', () => {
    it('should throw if null', () => {
      expect(() => service.isAssetTypeNull(null)).toThrow(
        "Can't Get Asset Type",
      );
    });

    it('should not throw if not null', () => {
      expect(() => service.isAssetTypeNull({} as any)).not.toThrow();
    });
  });

  describe('renderPathWithPlaceHolder', () => {
    it('should replace placeholder and whitespaces', () => {
      const result = service.renderPathWithPlaceHolder(
        '/base/{{PLACEHOLDER}}/img',
        '{{PLACEHOLDER}}',
        'my test string',
      );
      expect(result).toContain('/base/my_test_string/img');
    });
  });

  describe('uploadAvatar', () => {
    it('should throw if asset type not found', async () => {
      assetTypeRepo.findOne.mockResolvedValue(null);
      await expect(service.uploadAvatar({} as any, 'user-1')).rejects.toThrow(
        "Can't Get Asset Type",
      );
    });

    it('should upload via assetProvider with correct params', async () => {
      assetTypeRepo.findOne.mockResolvedValue({ id: 'type-1' });
      assetRepo.findOne.mockResolvedValue({ sortableKey: 'last-key' });

      const file = { originalname: 'avatar.png' } as any;
      await service.uploadAvatar(file, 'user-1');

      expect(assetProvider.main).toHaveBeenCalledWith(
        file,
        expect.stringContaining('user-1'),
        'type-1',
        'user-1',
        'last-key',
      );
    });
  });

  describe('uploadInstituteLogo', () => {
    it('should throw if asset type not found', async () => {
      assetTypeRepo.findOne.mockResolvedValue(null);
      await expect(
        service.uploadInstituteLogo({} as any, 'inst-1'),
      ).rejects.toThrow("Can't Get Asset Type");
    });

    it('should upload via assetProvider using LexoRank fallback if no last key', async () => {
      assetTypeRepo.findOne.mockResolvedValue({ id: 'type-inst' });
      assetRepo.findOne.mockResolvedValue(null); // No last asset

      const file = { originalname: 'logo.png' } as any;
      await service.uploadInstituteLogo(file, 'inst-name');

      expect(assetProvider.main).toHaveBeenCalledWith(
        file,
        expect.stringContaining('inst-name'),
        'type-inst',
        'inst-name',
        expect.any(String), // LexoRank middle
      );
    });
  });

  describe('uploadInstituteBranchImages', () => {
    it('should throw if asset type not found', async () => {
      assetTypeRepo.findOne.mockResolvedValue(null);
      await expect(
        service.uploadInstituteBranchImages('u-1', [], 'inst', 'branch', 'key'),
      ).rejects.toThrow("Can't Get Asset Type");
    });

    it('should prepare paths map and call mainMultiple', async () => {
      assetTypeRepo.findOne.mockResolvedValue({ id: 'type-inst' });

      const files = [
        { originalname: 'img1.png' },
        { originalname: 'img2.png' },
      ] as any[];
      await service.uploadInstituteBranchImages(
        'u-1',
        files,
        'Inst Name',
        'Branch Name',
        'sort-key',
      );

      expect(assetProvider.mainMultiple).toHaveBeenCalledWith(
        files,
        expect.any(Map),
        'u-1',
        'type-inst',
        'sort-key',
      );

      // Verify map contains originalnames
      const mapArg = assetProvider.mainMultiple.mock.calls[0][1];
      expect(mapArg.has('img1.png')).toBe(true);
      expect(mapArg.has('img2.png')).toBe(true);
    });
  });
});
