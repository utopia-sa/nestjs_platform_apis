import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { PaginationResponseDto } from '../../common/dto/pagination-response.dto';
import { CourseEntity } from '../course.entity';

/**
 * Handles searching and filtering courses.
 */
@Injectable()
export class CourseSearchService {
  constructor(
    @InjectRepository(CourseEntity)
    private readonly courseRepo: Repository<CourseEntity>,
  ) {}

  checkOffset(offset: number) {
    if (offset === 0) {
      throw new HttpException(
        `Offset must start with one`,
        HttpStatus.BAD_REQUEST,
      );
    }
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
}
