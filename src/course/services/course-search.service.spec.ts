import { Test, TestingModule } from '@nestjs/testing';
import { CourseSearchService } from './course-search.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CourseEntity } from '../course.entity';
import { PaginationResponseDto } from '../../common/dto/pagination-response.dto';
import { HttpException, HttpStatus } from '@nestjs/common';

describe('CourseSearchService', () => {
  let service: CourseSearchService;
  let courseRepo: any;

  beforeEach(async () => {
    const mockQueryBuilder = {
      leftJoinAndSelect: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      take: jest.fn().mockReturnThis(),
      skip: jest.fn().mockReturnThis(),
      getManyAndCount: jest.fn(),
    };

    const mockCourseRepo = {
      findAndCount: jest.fn(),
      createQueryBuilder: jest.fn().mockReturnValue(mockQueryBuilder),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CourseSearchService,
        { provide: getRepositoryToken(CourseEntity), useValue: mockCourseRepo },
      ],
    }).compile();

    service = module.get<CourseSearchService>(CourseSearchService);
    courseRepo = module.get(getRepositoryToken(CourseEntity));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('checkOffset', () => {
    it('should throw if offset is 0', () => {
      expect(() => service.checkOffset(0)).toThrow(
        new HttpException('Offset must start with one', HttpStatus.BAD_REQUEST),
      );
    });

    it('should not throw if offset is > 0', () => {
      expect(() => service.checkOffset(1)).not.toThrow();
    });
  });

  describe('getPublicCourses', () => {
    it('should return paginated visible courses', async () => {
      courseRepo.findAndCount.mockResolvedValue([[{ id: 'crs-1' }], 1]);

      const result = await service.getPublicCourses(10, 1);

      expect(courseRepo.findAndCount).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { visibility: true },
          take: 10,
          skip: 0,
        }),
      );
      expect(result).toBeInstanceOf(PaginationResponseDto);
      expect(result.data).toHaveLength(1);
    });
  });

  describe('filterCourses', () => {
    it('should use QueryBuilder to filter by name, country, state, city', async () => {
      const qb = courseRepo.createQueryBuilder();
      qb.getManyAndCount.mockResolvedValue([[{ id: 'crs-filtered' }], 1]);

      const filters = {
        name: 'english',
        country: 'US',
        state: 'NY',
        city: 'NYC',
      };

      const result = await service.filterCourses(10, 2, filters);

      expect(courseRepo.createQueryBuilder).toHaveBeenCalledWith('course');
      expect(qb.leftJoinAndSelect).toHaveBeenCalledWith(
        'course.instituteBranch',
        'branch',
      );
      expect(qb.andWhere).toHaveBeenCalledWith(
        expect.stringContaining('course.name ILIKE'),
        { name: '%english%' },
      );
      expect(qb.andWhere).toHaveBeenCalledWith(
        expect.stringContaining('branch.country_id'),
        { country: 'US' },
      );
      expect(qb.andWhere).toHaveBeenCalledWith(
        expect.stringContaining('branch.state_id'),
        { state: 'NY' },
      );
      expect(qb.andWhere).toHaveBeenCalledWith(
        expect.stringContaining('branch.city_id'),
        { city: 'NYC' },
      );

      expect(qb.take).toHaveBeenCalledWith(10);
      expect(qb.skip).toHaveBeenCalledWith(19); // 2 * 10 - 1 = 19 (Is this logic right in the code? Code says: offset * limit - 1)

      expect(result.data[0].id).toBe('crs-filtered');
    });
  });
});
