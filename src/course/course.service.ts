import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { checkUpdateBody } from 'src/utils/check-partial-update.util';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { SubCategoryEntity } from 'src/sub-category/sub-category.entity';

import { CurrencyEntity } from 'src/finance/currency.entity';

import { DurationEntity } from 'src/duration/durations.entity';

import { PaginationResponseDto } from 'src/utils/dto/pagination-resposne.dto';
import { CourseEntity } from './course.entity';

import { CreateCourseDto } from './dto/create-course.dto';
import { CreateCourseDuration } from './dto/create-course-duration.dto';
// import { CourseDurationPriceEntity } from './sub-entities/course-duration-price.entity';

@Injectable()
export class CourseService {
  constructor(
    @InjectRepository(CourseEntity)
    private courseRepo: Repository<CourseEntity>,

    // @InjectRepository(CourseDurationPriceEntity)
    // private courseDurationPriceRepo: Repository<CourseDurationPriceEntity>,

    @InjectRepository(DurationEntity)
    private durationRepo: Repository<DurationEntity>,

    @InjectRepository(InstituteBranchesEntity)
    private instituteBranchRepo: Repository<InstituteBranchesEntity>,

    @InjectRepository(SubCategoryEntity)
    private serviceRepo: Repository<SubCategoryEntity>,

    @InjectRepository(CurrencyEntity)
    private currencyRepo: Repository<CurrencyEntity>,
  ) {}

  async createCourse(user: JwtPayload, createCourseDto: CreateCourseDto) {
    const isInstituteBranchExist = await this.instituteBranchRepo.existsBy({
      id: createCourseDto.instituteBranchId,
    });
    if (!isInstituteBranchExist) {
      throw new HttpException(`Institute Not Exist`, HttpStatus.BAD_REQUEST);
    }

    const isServiceExist = await this.serviceRepo.existsBy({
      id: createCourseDto.subCategoryId,
    });
    if (!isServiceExist) {
      throw new HttpException(`Service Not Exist`, HttpStatus.BAD_REQUEST);
    }

    // const courseDurationDto = createCourseDto.courseDurations;

    // await this.courseDurationChecker(courseDurationDto);
    // const courseDurationPriceEntities =
    //   this.buildCourseDurationPriceEntity(courseDurationDto);
    const courseEntity = this.courseRepo.create({
      ...createCourseDto,
      owner: { id: user.id },
      instituteBranch: { id: createCourseDto.instituteBranchId },
      subCategory: { id: createCourseDto.subCategoryId },
      // durationPrices: courseDurationPriceEntities,
    });
    return await this.courseRepo.save(courseEntity);
  }

  // buildCourseDurationPriceEntity(courseDurationArray: CreateCourseDuration[]) {
  //   const finResult: CourseDurationPriceEntity[] = [];
  //   for (const item of courseDurationArray) {
  //     const courseDurationPriceEntity = this.courseDurationPriceRepo.create({
  //       duration: { id: item.durationId },
  //       currency: { id: item.currencyId },
  //       price: item.price,
  //     });

  //     finResult.push(courseDurationPriceEntity);
  //   }
  //   return finResult;
  // }

  async courseDurationChecker(courseDurationArray: CreateCourseDuration[]) {
    for (const item of courseDurationArray) {
      const currencyId = item.currencyId;
      const isCurrencyExist = await this.currencyRepo.existsBy({
        id: currencyId,
      });
      if (!isCurrencyExist) {
        throw new HttpException(`currency Not Exist`, HttpStatus.BAD_REQUEST);
      }

      const durationId = item.durationId;
      const isDurationExist = await this.durationRepo.existsBy({
        id: durationId,
      });

      if (!isDurationExist) {
        throw new HttpException(`duration Not Exist`, HttpStatus.BAD_REQUEST);
      }
    }
  }

  async updateCourse(id: string, body: Partial<CreateCourseDto>) {
    checkUpdateBody(body);
    // this.checkPricesDiscount(body.discountPercentage, body.discountAmount);
    const course = await this.courseRepo.findOne({
      where: { id: id },
    });

    if (!course) {
      throw new HttpException('course not found', HttpStatus.NOT_FOUND);
    }
    const updatedInstitute = Object.assign(course, body);
    return await this.courseRepo.save(updatedInstitute);
  }

  checkPricesDiscount(
    discountPercentage: number | undefined,
    discountAmount: number | undefined,
  ) {
    if (discountPercentage !== undefined && discountAmount !== undefined) {
      throw new Error(
        'Provide only one of: discountPercentage or discountAmount.',
      );
    }
    // ...rest of your logic...
  }

  async getPublicCourses(
    limit: number,
    offset: number,
  ): Promise<PaginationResponseDto<CourseEntity>> {
    this.checkOffset(offset);
    const [items, total] = await this.courseRepo.findAndCount({
      select: {
        id: true,
        name: true,
        nameAr: true,
        description: true,
        descriptionAr: true,
        // price: true,
        // currency: true,
        instituteBranch: true,
        createdDate: true,
      },
      where: { visibility: true },
      relations: {
        // currency: true,
        instituteBranch: {
          city: { state: true, country: true },
          institute: true,
        },
        subCategory: { category: true },
      },
      order: { createdDate: 'DESC' },
      take: limit,
      skip: offset - 1,
    });
    return new PaginationResponseDto(items, total, items.length, offset);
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
    this.checkOffset(offset);
    const { name, country, state, city } = filters;
    const qb = this.courseRepo
      .createQueryBuilder('course')
      .leftJoinAndSelect('course.instituteBranch', 'branch');
    // .leftJoinAndSelect('branch.country', 'country')
    // .leftJoinAndSelect('branch.state', 'state')
    // .leftJoinAndSelect('branch.city', 'city');

    if (filters.name) {
      qb.andWhere('(course.name ILIKE :name OR course.name_ar ILIKE :name)', {
        name: `%${name}%`,
      });
    }
    if (filters.country) {
      qb.andWhere('branch.country_id = :country', { country: `${country}` });
    }
    if (filters.state) {
      qb.andWhere('branch.state_id = :state', {
        state: `${state}`,
      });
    }
    if (filters.city) {
      qb.andWhere('branch.city_id = :city', {
        city: `${city}`,
      });
    }
    qb.take(limit);
    qb.skip(offset - 1);
    const [items, total] = await qb.getManyAndCount();
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  checkOffset(offset: number) {
    if (offset === 0) {
      throw new HttpException(
        `Offset must start with one`,
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
