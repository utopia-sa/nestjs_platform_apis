import { Test, TestingModule } from '@nestjs/testing';
import { CourseService } from './course.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CourseEntity } from '../course.entity';
import { CourseFeeEntity } from '../course-fee.entity';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { SubCategoryEntity } from 'src/sub-category/sub-category.entity';
import { CurrencyEntity } from 'src/finance/currency.entity';
import { IntervalFeeMangerService } from 'src/interval-fee-manger/interval-fee-manger.service';
import { CourseFeeService } from './course-fee.service';
import { CourseSearchService } from './course-search.service';
import { HttpException, HttpStatus } from '@nestjs/common';
import { PaginationResponseDto } from 'src/common/dto/pagination-response.dto';
import * as intervalCheck from 'src/utils/check-interval-week.util';
import * as validator from 'class-validator';

jest.spyOn(intervalCheck, 'areIntervalWeekValid');
jest.spyOn(validator, 'validateSync');

describe('CourseService', () => {
  let service: CourseService;
  let courseRepo: any;
  let instituteBranchRepo: any;
  let subCategoryRepo: any;
  let intervalFeeManger: any;
  let courseFeeService: any;
  let courseSearchService: any;
  let courseFeeRepo: any;

  beforeEach(async () => {
    const mockRepo = {
      findOne: jest.fn(),
      findAndCount: jest.fn(),
      existsBy: jest.fn(),
      create: jest.fn().mockImplementation((dto) => dto),
      save: jest.fn().mockImplementation(async (e) => e),
      softDelete: jest.fn(),
    };

    const mockIntervalFeeManger = {
      prepareIntervalFees: jest.fn(),
    };

    const mockCourseFeeService = {
      createCourseFeeEntities: jest.fn(),
    };

    const mockCourseSearchService = {
      getPublicCourses: jest.fn(),
      filterCourses: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CourseService,
        {
          provide: getRepositoryToken(CourseEntity),
          useValue: { ...mockRepo },
        },
        {
          provide: getRepositoryToken(CourseFeeEntity),
          useValue: { ...mockRepo },
        },
        {
          provide: getRepositoryToken(InstituteBranchesEntity),
          useValue: { ...mockRepo },
        },
        {
          provide: getRepositoryToken(SubCategoryEntity),
          useValue: { ...mockRepo },
        },
        {
          provide: getRepositoryToken(CurrencyEntity),
          useValue: { ...mockRepo },
        },
        { provide: IntervalFeeMangerService, useValue: mockIntervalFeeManger },
        { provide: CourseFeeService, useValue: mockCourseFeeService },
        { provide: CourseSearchService, useValue: mockCourseSearchService },
      ],
    }).compile();

    service = module.get<CourseService>(CourseService);
    courseRepo = module.get(getRepositoryToken(CourseEntity));
    instituteBranchRepo = module.get(
      getRepositoryToken(InstituteBranchesEntity),
    );
    subCategoryRepo = module.get(getRepositoryToken(SubCategoryEntity));
    courseFeeRepo = module.get(getRepositoryToken(CourseFeeEntity));
    intervalFeeManger = module.get(IntervalFeeMangerService);
    courseFeeService = module.get(CourseFeeService);
    courseSearchService = module.get(CourseSearchService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('createCourse', () => {
    it('should throw if institute branch does not exist', async () => {
      instituteBranchRepo.existsBy.mockResolvedValue(false);

      await expect(
        service.createCourse(
          { id: 'u-1' } as any,
          { instituteBranchId: 'branch-1' } as any,
        ),
      ).rejects.toThrow(
        new HttpException('Institute Not Exist', HttpStatus.BAD_REQUEST),
      );
    });

    it('should throw if subcategory does not exist', async () => {
      instituteBranchRepo.existsBy.mockImplementationOnce(() =>
        Promise.resolve(true),
      );
      subCategoryRepo.existsBy.mockImplementationOnce(() =>
        Promise.resolve(false),
      );

      await expect(
        service.createCourse(
          { id: 'u-1' } as any,
          { instituteBranchId: 'branch-1', subCategoryId: 'sub-1' } as any,
        ),
      ).rejects.toThrow(
        new HttpException('Sub Category Not Exist', HttpStatus.BAD_REQUEST),
      );
    });

    it('should throw if fee intervals are invalid', async () => {
      instituteBranchRepo.existsBy.mockImplementationOnce(() =>
        Promise.resolve(true),
      );
      subCategoryRepo.existsBy.mockImplementationOnce(() =>
        Promise.resolve(true),
      );
      (intervalCheck.areIntervalWeekValid as jest.Mock).mockReturnValue(false);

      await expect(
        service.createCourse(
          { id: 'user' } as any,
          { instituteBranchId: '1', subCategoryId: '2', fees: [{}] } as any,
        ),
      ).rejects.toThrow('Course fee intervals overlap or are invalid');
    });

    it('should create and save process ignoring undefined fees', async () => {
      instituteBranchRepo.existsBy.mockImplementationOnce(() =>
        Promise.resolve(true),
      );
      subCategoryRepo.existsBy.mockImplementationOnce(() =>
        Promise.resolve(true),
      );

      const dto: any = { instituteBranchId: 'b-1', subCategoryId: 'sc-1' };
      const result = await service.createCourse({ id: 'user' } as any, dto);

      expect(courseRepo.create).toHaveBeenCalledWith(
        expect.objectContaining({
          instituteBranch: { id: 'b-1' },
          subCategory: { id: 'sc-1' },
          fees: undefined,
        }),
      );
      expect(result.instituteBranch.id).toBe('b-1');
    });
  });

  describe('visibilityToggle', () => {
    it('should throw if course not found', async () => {
      courseRepo.findOne.mockResolvedValue(null);
      await expect(service.visibilityToggle('fail')).rejects.toThrow(
        'Course not found',
      );
    });

    it('should toggle visibility flag and save', async () => {
      courseRepo.findOne.mockResolvedValue({ id: 'crs-1', visibility: false });

      const result = await service.visibilityToggle('crs-1');
      expect(result.visibility).toBe(true);
    });
  });

  describe('updateCourse', () => {
    it('should throw if course not found', async () => {
      courseRepo.findOne.mockResolvedValue(null);
      await expect(service.updateCourse('c-1', {} as any)).rejects.toThrow(
        'course not found',
      );
    });

    it('should prepare new fees validate them and save mapping via courseFeeRepo', async () => {
      const mockCourse = { id: 'c-1', fees: [] };
      courseRepo.findOne.mockResolvedValue(mockCourse);

      const feeDtoArray = [{ amount: 100, currency: { id: 'cur-1' } }];
      intervalFeeManger.prepareIntervalFees.mockReturnValue(feeDtoArray);
      (validator.validateSync as jest.Mock).mockReturnValue([]);

      courseFeeRepo.create.mockReturnValue({ entityFee: true });

      await service.updateCourse('c-1', { name: 'New Name' } as any);

      expect(courseRepo.create).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'New Name', id: 'c-1' }),
      );
      expect(courseFeeRepo.create).toHaveBeenCalledWith(
        expect.objectContaining({ currency: { id: 'cur-1' } }),
      );
    });
  });

  describe('getInstituteBranchCourses', () => {
    it('should throw if branch not exist', async () => {
      instituteBranchRepo.existsBy.mockResolvedValue(false);
      await expect(
        service.getInstituteBranchCourses(10, 1, 'b-1'),
      ).rejects.toThrow('Institute Branch Not Exist');
    });

    it('should return paginated branch courses', async () => {
      instituteBranchRepo.existsBy.mockResolvedValue(true);
      courseRepo.findAndCount.mockResolvedValue([[{ id: 'crs-1' }], 1]);

      const result = await service.getInstituteBranchCourses(10, 1, 'b-1');

      expect(result).toBeInstanceOf(PaginationResponseDto);
      expect(result.totalCount).toBe(1);
    });
  });

  describe('getCourse', () => {
    it('should throw if not found', async () => {
      courseRepo.findOne.mockResolvedValue(null);
      await expect(service.getCourse('no')).rejects.toThrow('Course Not Found');
    });

    it('should return course by id', async () => {
      courseRepo.findOne.mockResolvedValue({ id: 'c-1' });
      const result = await service.getCourse('c-1');
      expect(result.id).toBe('c-1');
    });
  });

  describe('delegation to CourseSearchService', () => {
    it('should call getPublicCourses on courseSearchService', async () => {
      courseSearchService.getPublicCourses.mockResolvedValue('public-courses');
      const result = await service.getPublicCourses(10, 1);
      expect(result).toBe('public-courses');
    });

    it('should call filterCourses on courseSearchService', async () => {
      courseSearchService.filterCourses.mockResolvedValue('filtered-courses');
      const result = await service.filterCourses(10, 1, { name: 'E' });
      expect(result).toBe('filtered-courses');
    });
  });

  describe('deleteCourse', () => {
    it('should throw if not found', async () => {
      courseRepo.findOne.mockResolvedValue(null);
      await expect(service.deleteCourse('c-1')).rejects.toThrow(
        'Course not found',
      );
    });

    it('should soft delete', async () => {
      courseRepo.findOne.mockResolvedValue({ id: 'c-1' });
      await service.deleteCourse('c-1');
      expect(courseRepo.softDelete).toHaveBeenCalledWith('c-1');
    });
  });
});
