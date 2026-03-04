import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { SubCategoryEntity } from 'src/sub-category/sub-category.entity';
import { CurrencyEntity } from 'src/finance/currency.entity';
import { PaginationResponseDto } from 'src/common/dto/pagination-response.dto';
import { CourseEntity } from './course.entity';
import { CreateCourseDto } from './dto/create-course.dto';
import { CourseFeeEntity } from './course-fee.entity';
import { areIntervalWeekValid } from 'src/utils/check-interval-week.util';
import { UpdateCourseDto } from './dto/update-course.dto';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { IntervalFeeMangerService } from 'src/interval-fee-manger/interval-fee-manger.service';
import { CourseFeeService } from './services/course-fee.service';
import { CourseSearchService } from './services/course-search.service';

/**
 * Lean CourseService handling core logic, CRUD operations, and delegating
 * fee logic to CourseFeeService and search logic to CourseSearchService.
 */
@Injectable()
export class CourseService {
  constructor(
    @InjectRepository(CourseEntity)
    private readonly courseRepo: Repository<CourseEntity>,

    @InjectRepository(CourseFeeEntity)
    private readonly courseFeeRepo: Repository<CourseFeeEntity>,

    @InjectRepository(InstituteBranchesEntity)
    private readonly instituteBranchRepo: Repository<InstituteBranchesEntity>,

    @InjectRepository(SubCategoryEntity)
    private readonly subCategoryRepo: Repository<SubCategoryEntity>,

    @InjectRepository(CurrencyEntity)
    private readonly currencyRepo: Repository<CurrencyEntity>,

    private readonly intervalFeeManger: IntervalFeeMangerService,
    private readonly courseFeeService: CourseFeeService,
    private readonly courseSearchService: CourseSearchService,
  ) {}

  async createCourse(user: JwtPayload, createCourseDto: CreateCourseDto) {
    const { instituteBranchId, subCategoryId, fees } = createCourseDto;

    const isInstituteBranchExist = await this.instituteBranchRepo.existsBy({
      id: instituteBranchId,
    });
    if (!isInstituteBranchExist) {
      throw new HttpException(`Institute Not Exist`, HttpStatus.BAD_REQUEST);
    }

    const isSubCategoryExist = await this.subCategoryRepo.existsBy({
      id: subCategoryId,
    });

    if (!isSubCategoryExist) {
      throw new HttpException(`Sub Category Not Exist`, HttpStatus.BAD_REQUEST);
    }

    if (fees && !areIntervalWeekValid(fees)) {
      throw new HttpException(
        'Course fee intervals overlap or are invalid',
        HttpStatus.BAD_REQUEST,
      );
    }

    const feesEntities = fees
      ? this.courseFeeService.createCourseFeeEntities(fees)
      : undefined;

    const courseEntity = this.courseRepo.create({
      ...createCourseDto,
      instituteBranch: { id: instituteBranchId },
      subCategory: { id: subCategoryId },
      fees: feesEntities,
    });
    return await this.courseRepo.save(courseEntity);
  }

  async visibilityToggle(courseId: string) {
    const course = await this.courseRepo.findOne({
      where: { id: courseId },
    });
    if (!course)
      throw new HttpException('Course not found', HttpStatus.NOT_FOUND);

    course.visibility = !course.visibility;
    return this.courseRepo.save(course);
  }

  async updateCourse(id: string, body: UpdateCourseDto) {
    const { fees, ...courseData } = body;

    const course = await this.courseRepo.findOne({
      where: { id: id },
      relations: { fees: true },
    });

    if (!course) {
      throw new HttpException('course not found', HttpStatus.NOT_FOUND);
    }

    const updatedCourse = this.courseRepo.create({
      id: course.id,
      ...courseData,
      subCategory: courseData.subCategoryId
        ? { id: courseData.subCategoryId }
        : undefined,
      instituteBranch: courseData.instituteBranchId
        ? { id: courseData.instituteBranchId }
        : undefined,
    });
    updatedCourse.fees = [];

    const feeDtoArray = this.intervalFeeManger.prepareIntervalFees(
      fees,
      course.fees,
    );

    for (const dto of feeDtoArray) {
      const errors = validateSync(plainToInstance(UpdateCourseDto, dto));
      if (errors.length > 0) {
        const messages = errors.flatMap((e) =>
          Object.values(e.constraints ?? {}),
        );
        throw new HttpException(messages as any, HttpStatus.BAD_REQUEST);
      }
    }

    const newFeesArray = feeDtoArray.map((dto) =>
      this.courseFeeRepo.create({
        ...dto,
        currency: { id: dto.currency?.id },
      }),
    );

    updatedCourse.fees = newFeesArray;
    return await this.courseRepo.save(updatedCourse);
  }

  async getInstituteBranchCourses(
    limit: number,
    offset: number,
    instituteBranchId: string,
    searchString?: string,
    visibility?: boolean,
  ) {
    const institute = await this.instituteBranchRepo.existsBy({
      id: instituteBranchId,
    });
    if (!institute) {
      throw new HttpException(
        'Institute Branch Not Exist',
        HttpStatus.NOT_FOUND,
      );
    }

    const [items, total] = await this.courseRepo.findAndCount({
      where: {
        instituteBranch: { id: instituteBranchId },
        visibility: visibility,
        name: searchString ? ILike(`%${searchString}%`) : undefined,
      },
      relations: {
        instituteBranch: { oneTimeFees: { type: true } },
        fees: { currency: true },
        subCategory: true,
      },
      order: { subCategory: { sortableKey: 'ASC' } },
      take: limit,
      skip: (offset - 1) * limit,
    });

    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getCourse(id: string) {
    const course = await this.courseRepo.findOne({
      where: { id: id },
      relations: {
        instituteBranch: {
          city: { state: true, country: true },
          institute: true,
          oneTimeFees: { type: true },
        },
        fees: { currency: true },
        subCategory: { category: true },
      },
      order: { fees: { fromWeeks: 'ASC' } },
    });
    if (!course) {
      throw new HttpException('Course Not Found', HttpStatus.NOT_FOUND);
    }
    return course;
  }

  async getPublicCourses(limit: number, offset: number) {
    return this.courseSearchService.getPublicCourses(limit, offset);
  }

  async filterCourses(
    limit: number,
    offset: number,
    filters: {
      country?: string;
      state?: string;
      city?: string;
      name?: string;
    },
  ) {
    return this.courseSearchService.filterCourses(limit, offset, filters);
  }

  async deleteCourse(courseId: string): Promise<void> {
    const course = await this.courseRepo.findOne({
      where: { id: courseId },
    });
    if (!course)
      throw new HttpException('Course not found', HttpStatus.NOT_FOUND);

    await this.courseRepo.softDelete(course.id);
  }
}
