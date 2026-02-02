import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { SubCategoryEntity } from 'src/sub-category/sub-category.entity';

import { CurrencyEntity } from 'src/finance/currency.entity';

import { PaginationResponseDto } from 'src/utils/dto/pagination-response.dto';
import { CourseEntity } from './course.entity';

import { CreateCourseDto } from './dto/create-course.dto';
import { CreateCourseFeeDto } from './dto/create-course-fee.dto';
import { CourseFeeEntity } from './course-fee.entity';
import { areIntervalWeekValid } from 'src/utils/check-interval-week.util';
import { UpdateCourseFeeDto } from './dto/update-course-fee.dto';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
// import {
//   handleCreatingFees,
//   handleDeletingFees,
//   handleUpdatingFees,
//   splitFeesToExistAndNotExistUsingIdChecker,
// } from 'src/utils/interval-fee-util';
import { UpdateCourseDto } from './dto/update-course.dto';
import { IntervalFeeMangerService } from 'src/interval-fee-manger/interval-fee-manger.service';

// import { CourseDurationPriceEntity } from './sub-entities/course-duration-price.entity';

@Injectable()
export class CourseService {
  constructor(
    @InjectRepository(CourseEntity)
    private courseRepo: Repository<CourseEntity>,

    @InjectRepository(CourseFeeEntity)
    private courseFeeRepo: Repository<CourseFeeEntity>,

    @InjectRepository(InstituteBranchesEntity)
    private instituteBranchRepo: Repository<InstituteBranchesEntity>,

    @InjectRepository(SubCategoryEntity)
    private subCategoryRepo: Repository<SubCategoryEntity>,

    @InjectRepository(CurrencyEntity)
    private currencyRepo: Repository<CurrencyEntity>,

    private readonly intervalFeeManger: IntervalFeeMangerService,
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

    const feesEntities = fees ? this.createCourseFeeEntities(fees) : undefined;
    console.log(createCourseDto.startingDate);
    console.log(createCourseDto.endingDate);
    const courseEntity = this.courseRepo.create({
      ...createCourseDto,
      instituteBranch: { id: instituteBranchId },
      subCategory: { id: subCategoryId },
      fees: feesEntities,
      // durationPrices: courseDurationPriceEntities,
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

  createCourseFeeEntities(fees: CreateCourseFeeDto[], courseId?: string) {
    const courseFees: CourseFeeEntity[] = [];

    for (const fee of fees) {
      const feeEntity = this.courseFeeRepo.create({
        ...fee,
        currency: { id: fee.currencyId },
        course: courseId ? { id: courseId } : undefined,
      });
      courseFees.push(feeEntity);
    }
    return courseFees;
  }

  // createCourseFixedFeeEntities(fees: CreateCourseFeeDto[], courseId?: string) {
  //   const courseFees: CourseFeeEntity[] = [];

  //   for (const fee of fees) {
  //     const feeEntity = this.courseFeeRepo.create({
  //       ...fee,
  //       currency: { id: fee.currencyId },
  //       course: { id: courseId ?? undefined },
  //     });
  //     courseFees.push(feeEntity);
  //   }
  //   return courseFees;
  // }

  // createCourseSupplementFeeEntities(
  //   fees: CreateCourseFeeDto[],
  //   courseId?: string,
  // ) {
  //   const courseFees: CourseFeeEntity[] = [];

  //   for (const fee of fees) {
  //     const feeEntity = this.courseFeeRepo.create({
  //       ...fee,
  //       currency: { id: fee.currencyId },
  //       course: { id: courseId ?? undefined },
  //     });
  //     courseFees.push(feeEntity);
  //   }
  //   return courseFees;
  // }

  // async courseDurationChecker(courseDurationArray: CreateCourseDuration[]) {
  //   for (const item of courseDurationArray) {
  //     const currencyId = item.currencyId;
  //     const isCurrencyExist = await this.currencyRepo.existsBy({
  //       id: currencyId,
  //     });
  //     if (!isCurrencyExist) {
  //       throw new HttpException(`currency Not Exist`, HttpStatus.BAD_REQUEST);
  //     }
  //   }
  // }

  async updateCourse(id: string, body: UpdateCourseDto) {
    // checkUpdateBody(body);
    const { fees, ...courseData } = body;

    const course = await this.courseRepo.findOne({
      where: { id: id },
      relations: { fees: true },
    });

    if (!course) {
      throw new HttpException('course not found', HttpStatus.NOT_FOUND);
    }
    // const updatedInstitute = Object.assign(course, courseData);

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

    // let deletedFees: CourseFeeEntity[] = [];
    // if (fees) {
    //   if (!areIntervalWeekValid(fees)) {
    //     throw new HttpException(
    //       'Course fee intervals overlap or are invalid',
    //       HttpStatus.BAD_REQUEST,
    //     );
    //   }

    //   // const { newFees, existingFees } = this.splitFeesToExistAndNotExist(fees);
    //   const { newFees, existingFees } =
    //     splitFeesToExistAndNotExistUsingIdChecker(fees);

    //   console.log(newFees);

    //   // const createdBranches = this.handleCreatingFees(newFees);
    //   const createdEntities = handleCreatingFees(
    //     newFees,
    //     (fee) =>
    //       this.courseFeeRepo.create({
    //         ...fee,
    //         currency: { id: fee.currencyId },
    //       }),
    //     (dto) => {
    //       const errors = validateSync(plainToInstance(CreateCourseFeeDto, dto));
    //       return errors.flatMap((e) => Object.values(e.constraints || {}));
    //     },
    //   );

    //   // console.log(createdBranches);

    //   // const { notTouchedFees, updatedRecords } = this.handleUpdatingFees(
    //   //   existingFees,
    //   //   course.fees,
    //   // );
    //   const { notTouchedFees, updatedRecords } = handleUpdatingFees(
    //     existingFees,
    //     course.fees,
    //   );

    //   const incomingFeeIds = new Set(
    //     fees.filter((fee) => fee.id).map((fee) => fee.id),
    //   );
    //   const deletedFeesEntities = course.fees.filter(
    //     (existingFee) => existingFee.id && !incomingFeeIds.has(existingFee.id),
    //   );
    //   deletedFees.push(...deletedFeesEntities);

    //   // const deletedFeesEntities = this.handleDeletingFees(deletedFees);

    //   updatedCourse.fees = [
    //     ...createdEntities,
    //     ...updatedRecords,
    //     ...notTouchedFees,
    //     ...deletedFeesEntities,
    //   ];
    // }

    // deletedFees = fees && fees.length > 0 ? deletedFees : course.fees;

    // const deletedFeesEntities = handleDeletingFees(deletedFees);

    // // const deletedFeesEntities = this.handleDeletingFees(deletedFees);

    // console.log(deletedFeesEntities);

    // updatedCourse.fees.push(...deletedFeesEntities);

    const feeDtoArray = this.intervalFeeManger.prepareIntervalFees(
      fees,
      course.fees,
    );

    // console.log(feeDtoArray);

    for (const dto of feeDtoArray) {
      const errors = validateSync(plainToInstance(UpdateCourseDto, dto));
      if (errors.length > 0) {
        const messages = errors.flatMap((e) =>
          Object.values(e.constraints ?? {}),
        );
        throw new HttpException(messages, HttpStatus.BAD_REQUEST);
      }
    }

    const newFeesArray = feeDtoArray.map((dto) =>
      this.courseFeeRepo.create({
        ...dto,
        currency: { id: dto.currency?.id },
      }),
    );
    console.log(newFeesArray);

    updatedCourse.fees = newFeesArray;
    return await this.courseRepo.save(updatedCourse);
  }

  handleDeletingFees(deletedFeeRecords: CourseFeeEntity[]) {
    const deletedFeesEntities: CourseFeeEntity[] = [];

    for (const deletedFee of deletedFeeRecords) {
      deletedFee.deletedDate = new Date();
      deletedFeesEntities.push(deletedFee);
    }

    return deletedFeesEntities;
  }

  handleUpdatingFees(
    updateFees: UpdateCourseFeeDto[],
    existingFees: CourseFeeEntity[],
  ) {
    const updatedRecords: CourseFeeEntity[] = [];

    const existingFeesMap = new Map(existingFees.map((fee) => [fee.id, fee]));

    for (const updateFee of updateFees) {
      if (updateFee.id) {
        const updatedFee = existingFeesMap.get(updateFee.id);
        if (updatedFee) {
          Object.assign(updatedFee, updateFee);
          updatedRecords.push({
            ...updatedFee,
            ...(updatedFee.currency ? { currency: updatedFee.currency } : {}),
          });
          existingFeesMap.delete(updateFee.id);
        }
      }
    }
    const notTouchedFees = Array.from(existingFeesMap.values());
    return { notTouchedFees, updatedRecords };
  }

  handleCreatingFees(newFees: UpdateCourseFeeDto[]) {
    const newFeesEntities: CourseFeeEntity[] = [];
    for (const fee of newFees) {
      const dtoInstance = plainToInstance(CreateCourseFeeDto, fee);
      const errors = validateSync(dtoInstance);
      if (errors.length > 0) {
        const messages = errors
          .map((error) => Object.values(error.constraints || {}))
          .flat();

        throw new HttpException(messages, HttpStatus.BAD_REQUEST);
      }

      newFeesEntities.push(
        this.courseFeeRepo.create({
          ...fee,
          currency: { id: fee.currencyId },
        }),
      );
    }
    return newFeesEntities;
  }

  splitFeesToExistAndNotExist(fees: UpdateCourseFeeDto[]) {
    const newFees: UpdateCourseFeeDto[] = [];
    const existingFees: UpdateCourseFeeDto[] = [];
    for (const fee of fees) {
      if (!fee.id) {
        newFees.push(fee);
      } else {
        existingFees.push(fee);
      }
    }

    return { newFees, existingFees };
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

  async getPublicCourses(
    limit: number,
    offset: number,
  ): Promise<PaginationResponseDto<CourseEntity>> {
    this.checkOffset(offset);
    const [items, total] = await this.courseRepo.findAndCount({
      where: { visibility: true },
      relations: {
        instituteBranch: {
          city: { state: true, country: true },
          institute: true,
        },
        subCategory: { category: true },
        fees: { currency: true },
      },
      order: { createdDate: 'DESC' },
      take: limit,
      skip: (offset - 1) * limit,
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
    qb.skip(offset * limit - 1);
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

  async deleteCourse(courseId: string): Promise<void> {
    const course = await this.courseRepo.findOne({
      where: { id: courseId },
    });
    if (!course)
      throw new HttpException('Course not found', HttpStatus.NOT_FOUND);

    await this.courseRepo.softDelete(course.id);
  }
}
