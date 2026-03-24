import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ObjectLiteral, Repository } from 'typeorm';

import { PackageEntity } from '../entities/package.entity';
import { CourseEntity } from '../../course/course.entity';
import { AccommodationEntity } from '../../accommodation/accommodation.entity';
import { PackageDurationEntity } from '../entities/package-duration.entity';
import { AirportTransferFeeEntity } from '../../institute-branch-fee/airport-transfer/air-port-fee.entity';
import { TravelInsuranceFeeEntity } from '../../institute-branch-fee/travel-insurance/travel-insurance-fee.entity';

import { PaginationResponseDto } from '../../common/dto/pagination-response.dto';
import { JwtPayload } from '../../auth/payload/jwt.payload';

@Injectable()
export class PackageQueryService {
  constructor(
    @InjectRepository(PackageEntity)
    private readonly packageRepo: Repository<PackageEntity>,

    @InjectRepository(PackageDurationEntity)
    private readonly packageDurationRepo: Repository<PackageDurationEntity>,

    @InjectRepository(CourseEntity)
    private readonly courseRepo: Repository<CourseEntity>,

    @InjectRepository(AccommodationEntity)
    private readonly accommodationRepo: Repository<AccommodationEntity>,

    @InjectRepository(AirportTransferFeeEntity)
    private readonly airportTransferFee: Repository<AirportTransferFeeEntity>,

    @InjectRepository(TravelInsuranceFeeEntity)
    private readonly travelInsuranceFeeRepo: Repository<TravelInsuranceFeeEntity>,
  ) {}

  async findAll(limit: number, offset: number, visibility?: boolean) {
    const [items, total] = await this.packageRepo.findAndCount({
      where: { visibility: visibility },
      relations: {
        course: {
          instituteBranch: {
            city: { country: true },
            assets: true,
            videos: true,
            oneTimeFees: { currency: true },
          },
          fees: { currency: true },
        },
        accommodation: {
          accommodationType: true,
          roomType: true,
          bathroomType: true,
          dietType: true,
          underAgeSupplementFee: { currency: true },
          fees: { currency: true },
        },
        travelInsuranceFee: { currency: true },
        airportFee: { currency: true, airport: true, type: true },
        durationMaps: {
          duration: true,
          courseFee: { currency: true },
        },
        favoritedBy: { user: true },
      },

      order: {
        createdDate: 'ASC',
      },
      take: limit,
      skip: (offset - 1) * limit,
    });
    items.forEach((pkg) => {
      if (pkg.course?.instituteBranch?.assets) {
        pkg.course.instituteBranch.assets.sort((a, b) =>
          a.sortableKey.localeCompare(b.sortableKey),
        );
      }
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getFavoritePackagesOfUser(
    user: JwtPayload,
    limit: number,
    offset: number,
  ) {
    const [items, total] = await this.packageRepo.findAndCount({
      where: { favoritedBy: { user: { id: user.id } } },
      relations: {
        course: {
          instituteBranch: {
            city: { country: true },
            assets: true,
            videos: true,
          },
          fees: { currency: true },
        },
        accommodation: {
          accommodationType: true,
          roomType: true,
          bathroomType: true,
          dietType: true,
          underAgeSupplementFee: { currency: true },
        },
        travelInsuranceFee: { currency: true },
        airportFee: { currency: true, airport: true, type: true },
        durationMaps: {
          duration: true,
          courseFee: { currency: true },
        },
        favoritedBy: { user: true },
      },

      order: { createdDate: 'ASC' },
      take: limit,
      skip: (offset - 1) * limit,
    });
    // return new PaginationResponseDto(items, total, items.length, offset);

    // const [items, total] = await query.getManyAndCount();
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async findOne(id: string) {
    const pkg = await this.packageRepo.findOne({
      where: { id: id },
      relations: {
        course: {
          fees: { currency: true },
          instituteBranch: {
            oneTimeFees: { type: true, currency: true },
            sessionalFee: { type: true, currency: true },
            discounts: true,
            assets: true,
            videos: true,
            city: { country: true },
            travelInsurances: { fees: true },
          },
        },
        accommodation: {
          accommodationType: true,
          roomType: true,
          bathroomType: true,
          dietType: true,
          underAgeSupplementFee: { currency: true },
          fees: { currency: true },
        },
        travelInsuranceFee: { currency: true },
        airportFee: { currency: true, airport: true, type: true },
        durationMaps: { courseFee: { currency: true }, duration: true },
      },
      // order: { course: { instituteBranch: { assets: 'ASC' } } },
    });

    if (!pkg)
      throw new HttpException('Package not found', HttpStatus.NOT_FOUND);

    pkg.course.instituteBranch.assets.sort((a, b) =>
      a.sortableKey.localeCompare(b.sortableKey),
    );
    return pkg;
  }

  async findByInstitute(
    id: string,
    limit: number,
    offset: number,
    visibility?: boolean,
  ) {
    const [items, total] = await this.packageRepo.findAndCount({
      where: { visibility: visibility, course: { instituteBranch: { id } } },
      relations: {
        course: true,
        accommodation: {
          accommodationType: true,
          roomType: true,
          bathroomType: true,
          dietType: true,
          underAgeSupplementFee: { currency: true },
        },
        airportFee: { currency: true, airport: true, type: true },
        travelInsuranceFee: { currency: true },
      },
      take: limit,
      skip: (offset - 1) * limit,
    });

    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async findByCourse(id: string, limit: number, offset: number) {
    const [items, total] = await this.packageRepo.findAndCount({
      where: { course: { id } },
      relations: { course: true, accommodation: true },
      take: limit,
      skip: (offset - 1) * limit,
    });

    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getPackageDurationForCourse(courseId: string) {
    const course = await this.courseRepo.findOne({
      where: { id: courseId },
      relations: { fees: true },
    });

    if (!course) {
      throw new HttpException('Course not found', HttpStatus.NOT_FOUND);
    }

    const courseFees = course.fees;

    if (courseFees.length === 0) {
      throw new HttpException('Course Fee not exist', HttpStatus.NOT_FOUND);
    }

    const fixedPackageDurations = await this.packageDurationRepo.find();

    const result = fixedPackageDurations.map((duration) => {
      // Find a fee whose range covers the end of this duration
      let matchingFee = course.fees.find(
        (fee) =>
          fee.fromWeeks <= duration.toWeek && fee.toWeeks >= duration.toWeek,
      );

      if (!matchingFee) {
        matchingFee =
          course.fees
            .filter((fee) => fee.toWeeks <= duration.toWeek)
            .sort((a, b) => b.toWeeks - a.toWeeks)[0] || null;
      }

      return {
        durationId: duration.id,
        name: duration.name,
        nameAr: duration.nameAr,
        price: matchingFee
          ? Number(matchingFee.amount * duration.toWeek)
          : null,
        originalPrice: matchingFee ? Number(matchingFee.amount) : null,
        currency: matchingFee ? matchingFee.currency : null,
        feeId: matchingFee ? matchingFee.id : null,
      };
    });

    return result;
  }

  async checkEntityExists<T extends ObjectLiteral>(
    repository: Repository<T>,
    id: string,
    notFoundMessage: string,
  ): Promise<T> {
    const entity = await repository.findOne({ where: { id } as any });
    if (!entity) {
      throw new HttpException(notFoundMessage, HttpStatus.NOT_FOUND);
    }
    return entity;
  }
}
