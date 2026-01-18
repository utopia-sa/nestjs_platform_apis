import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreatePackageDto } from './dto/create-package.dto';
import { UpdatePackageDto } from './dto/update-package.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { PackageEntity } from './entities/package.entity';
import { ObjectLiteral, Repository } from 'typeorm';
import { CourseEntity } from 'src/course/course.entity';
import { AccommodationEntity } from 'src/accommodation/accommodation.entity';
import { PaginationResponseDto } from 'src/utils/dto/pagination-response.dto';
// import { PackageCourseFeeEntity } from './entities/package-course-fee.entity';
import { CreatePackageCourseFeeDto } from './dto/create-package-course-fee.dto';
import { CourseFeeEntity } from 'src/course/course-fee.entity';
import { AirportTransferFeeEntity } from 'src/institute-branch-fee/airport-transfer/air-port-fee.entity';
import { TravelInsuranceFeeEntity } from 'src/institute-branch-fee/travel-insurance/travel-insurance-fee.entity';
import { PackageDurationEntity } from './entities/package-duration.entity';
import { PackageDurationMapEntity } from './entities/package-duration-map.entity';
import { UpdatePackageCourseFeeDto } from './dto/update-package-course-fee.dto';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
// import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';

@Injectable()
export class PackageService {
  constructor(
    @InjectRepository(PackageEntity)
    private readonly packageRepo: Repository<PackageEntity>,

    @InjectRepository(PackageDurationEntity)
    private readonly packageDurationRepo: Repository<PackageDurationEntity>,

    @InjectRepository(PackageDurationMapEntity)
    private readonly packageDurationMapRepo: Repository<PackageDurationMapEntity>,

    @InjectRepository(CourseEntity)
    private readonly courseRepo: Repository<CourseEntity>,

    @InjectRepository(AccommodationEntity)
    private readonly accommodationRepo: Repository<AccommodationEntity>,

    @InjectRepository(AirportTransferFeeEntity)
    private readonly airportTransferFee: Repository<AirportTransferFeeEntity>,

    @InjectRepository(TravelInsuranceFeeEntity)
    private readonly travelInsuranceFeeRepo: Repository<TravelInsuranceFeeEntity>,
  ) {}

  async createPackage(createPackageDto: CreatePackageDto) {
    const {
      courseId,
      accommodationId,
      airportFeeId,
      travelInsuranceFeeId,
      packageCourseFees,
    } = createPackageDto;

    const course = await this.courseRepo.findOne({
      where: { id: courseId },
      relations: { fees: true },
    });
    if (!course) {
      throw new HttpException('courses not found', HttpStatus.NOT_FOUND);
    }

    this.checkPackageCourseFeeIsValid(course.fees, packageCourseFees);

    const { accommodation, travelInsurance, airportTransfer } =
      await this.getRelatedEntitiesIfExist(
        accommodationId,
        travelInsuranceFeeId,
        airportFeeId,
      );

    const pkg = this.packageRepo.create({
      ...createPackageDto,
      course: { id: course.id },

      durationMaps: packageCourseFees
        ? this.createPackageCourseFeesEntity(packageCourseFees)
        : undefined,

      accommodation: accommodation ? { id: accommodation.id } : accommodation,

      airportFee: airportTransfer
        ? { id: airportTransfer.id }
        : airportTransfer,

      travelInsuranceFee: travelInsurance
        ? { id: travelInsurance.id }
        : travelInsurance,
    });

    return await this.packageRepo.save(pkg);
  }

  checkPackageCourseFeeIsValid(
    courseFee: CourseFeeEntity[],
    packageCourseFee: CreatePackageCourseFeeDto[],
  ) {
    const validIds = new Set(courseFee.map((fee) => fee.id));

    const extraIds = packageCourseFee
      .map((pkg) => pkg.courseFeeId)
      .filter((id) => !validIds.has(id));

    if (extraIds.length > 0) {
      throw new Error(
        `Invalid course IDs in package Fee: ${extraIds.join(', ')}`,
      );
    }
  }

  createPackageCourseFeesEntity(
    packageCourseFees: CreatePackageCourseFeeDto[],
  ) {
    const packageDurationMapEntity: PackageDurationMapEntity[] = [];
    for (const packageCourse of packageCourseFees) {
      const packageEntity = this.packageDurationMapRepo.create({
        courseFee: { id: packageCourse.courseFeeId },
        duration: { id: packageCourse.durationId },
      });
      packageDurationMapEntity.push(packageEntity);
    }
    return packageDurationMapEntity;
  }

  async findAll(limit: number, offset: number, visibility?: boolean) {
    // console.log(visibility);
    const [items, total] = await this.packageRepo.findAndCount({
      where: { visibility: visibility },
      relations: {
        course: {
          instituteBranch: {
            city: { country: true },
            assets: true,
            videos: true,
          },
          fees: true,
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
      },

      order: { createdDate: 'ASC' },
      take: limit,
      skip: (offset - 1) * limit,
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getPackagesOfUser(
    user: JwtPayload,
    limit: number,
    offset: number,
    visibility?: boolean,
  ) {
    // console.log(visibility);
    const userId = user.id;
    const query = this.packageRepo
      .createQueryBuilder('package')
      .leftJoinAndSelect('package.course', 'course')
      .leftJoinAndSelect('course.instituteBranch', 'instituteBranch')
      .leftJoinAndSelect('instituteBranch.assets', 'assets')
      .leftJoinAndSelect('instituteBranch.videos', 'videos')
      .leftJoinAndSelect('package.accommodation', 'accommodation')
      .leftJoinAndSelect('accommodation.accommodationType', 'accommodationType')
      .leftJoinAndSelect('accommodation.roomType', 'roomType')
      .leftJoinAndSelect('accommodation.bathroomType', 'bathroomType')
      .leftJoinAndSelect('accommodation.dietType', 'dietType')
      .leftJoinAndSelect(
        'accommodation.underAgeSupplementFee',
        'underAgeSupplementFee',
      )
      .leftJoinAndSelect(
        'underAgeSupplementFee.currency',
        'underAgeSupplementFeeCurrency',
      )
      .leftJoinAndSelect('package.travelInsuranceFee', 'travelInsuranceFee')
      .leftJoinAndSelect(
        'travelInsuranceFee.currency',
        'travelInsuranceFeeCurrency',
      )
      .leftJoinAndSelect('package.airportFee', 'airportFee')
      .leftJoinAndSelect('airportFee.currency', 'airportFeeCurrency')
      .leftJoinAndSelect('airportFee.airport', 'airport')
      .leftJoinAndSelect('airportFee.type', 'airportFeeType')
      .leftJoinAndSelect('package.durationMaps', 'durationMaps')
      .leftJoinAndSelect('durationMaps.duration', 'duration')
      .leftJoinAndSelect('durationMaps.courseFee', 'courseFee')
      .leftJoinAndSelect('courseFee.currency', 'courseFeeCurrency')
      // Only join favorites for the specific user
      .leftJoinAndSelect(
        'package.favoritedBy',
        'favoritedBy',
        'favoritedBy.userId = :userId',
        { userId },
      )
      .where('package.visibility = :visibility', { visibility })
      .orderBy('CASE WHEN favoritedBy.id IS NOT NULL THEN 0 ELSE 1 END', 'ASC') // Favorites first!
      .addOrderBy('package.createdDate', 'ASC')
      .skip((offset - 1) * limit)
      .take(limit);

    const [items, total] = await query.getManyAndCount();
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async findOne(id: string) {
    const pkg = await this.packageRepo.findOne({
      where: { id: id },
      relations: {
        course: {
          fees: { currency: true },
          instituteBranch: {
            oneTimeFees: { currency: true },
            sessionalFee: { currency: true },
            discounts: true,
            assets: true,
            videos: true,
            city: { country: true },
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
    });

    if (!pkg)
      throw new HttpException('Package not found', HttpStatus.NOT_FOUND);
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

  async update(id: string, updatePackageDto: UpdatePackageDto) {
    const pkg = await this.packageRepo.findOne({
      where: { id: id },
      relations: { durationMaps: { courseFee: true, duration: true } },
    });
    if (!pkg) {
      throw new HttpException('Package not found', HttpStatus.NOT_FOUND);
    }

    const durationMap = pkg.durationMaps;
    // const { updatePackageDto } = updatePackageDto;
    if (updatePackageDto.packageCourseFees) {
      const x = this.updatePackageCourseFees(
        durationMap,
        updatePackageDto.packageCourseFees,
      );
      console.log(x);
    }

    const {
      courseId,
      accommodationId,
      airportFeeId,
      travelInsuranceFeeId,
      packageCourseFees,
    } = updatePackageDto;
    const packageEntity = this.packageRepo.create({
      id: pkg.id,
      course: courseId ? { id: courseId } : pkg.course,
      accommodation: accommodationId
        ? { id: accommodationId }
        : pkg.accommodation,
      airportFee: airportFeeId ? { id: airportFeeId } : pkg.airportFee,
      travelInsuranceFee: travelInsuranceFeeId
        ? { id: travelInsuranceFeeId }
        : pkg.travelInsuranceFee,
      durationMaps: packageCourseFees
        ? this.updatePackageCourseFees(durationMap, packageCourseFees)
        : pkg.durationMaps,
    });
    return await this.packageRepo.save(packageEntity);
  }

  updatePackageCourseFees(
    packageDurationMapEntity: PackageDurationMapEntity[],
    packageCourseFees: UpdatePackageCourseFeeDto[],
  ) {
    // 1. Fetch existing course fees for this package
    const existingFees = packageDurationMapEntity;

    // 2. Create a set of incoming IDs
    const incomingIds = new Set(
      packageCourseFees.filter((f) => f.id).map((f) => f.id),
    );

    // 3. Update existing and insert new
    const updating: PackageDurationMapEntity[] = [];
    const creating: PackageDurationMapEntity[] = [];
    const deleting: PackageDurationMapEntity[] = [];
    for (const feeDto of packageCourseFees) {
      console.log(feeDto);
      if (feeDto.id) {
        const existingRecord = packageDurationMapEntity.find(
          (e) => e.id === feeDto.id,
        );
        if (!existingRecord) {
          continue;
        }
        // Exists: Update record
        // await this.packageCourseFeeRepo.update({ id: feeDto.id }, feeDto);

        updating.push(
          this.packageDurationMapRepo.create({
            id: feeDto.id,
            ...feeDto,
            duration: feeDto.durationId
              ? { id: feeDto.durationId }
              : existingRecord.duration,
            courseFee: feeDto.courseFeeId
              ? { id: feeDto.courseFeeId }
              : existingRecord.courseFee,
          }),
        );
      } else {
        // New: Insert record (attach to packageId)
        creating.push(
          this.packageDurationMapRepo.create({
            ...feeDto,
            duration: { id: feeDto.durationId },
            courseFee: { id: feeDto.courseFeeId },
          }),
        );
      }
    }

    // 4. Remove deleted records (those not in incomingIds)
    const toDelete = existingFees.filter((fee) => !incomingIds.has(fee.id));
    for (const del of toDelete) {
      deleting.push(
        this.packageDurationMapRepo.create({
          id: del.id,
          deletedDate: new Date(),
        }),
      );
      // await this.packageCourseFeeRepo.delete({ id: del.id });
    }

    return [...creating, ...updating, ...deleting];
  }

  async remove(id: string) {
    const pkg = await this.packageRepo.findOne({ where: { id } });
    if (!pkg)
      throw new HttpException('package not found', HttpStatus.NOT_FOUND);

    await this.packageRepo.softDelete({ id: pkg.id });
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
        price: matchingFee ? Number(matchingFee.amount) : null,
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

  async getRelatedEntitiesIfExist(
    accommodationId?: string,
    travelInsuranceId?: string,
    airportTransferId?: string,
  ) {
    // Only fetch if ID is provided; otherwise return undefined.
    const accommodation = accommodationId
      ? await this.checkEntityExists(
          this.accommodationRepo,
          accommodationId,
          'accommodation not found',
        )
      : undefined;

    const travelInsurance = travelInsuranceId
      ? await this.checkEntityExists(
          this.travelInsuranceFeeRepo,
          travelInsuranceId,
          'travel insurance not found',
        )
      : undefined;

    const airportTransfer = airportTransferId
      ? await this.checkEntityExists(
          this.airportTransferFee,
          airportTransferId,
          'airport transfer not found',
        )
      : undefined;

    return {
      accommodation,
      travelInsurance,
      airportTransfer,
    };
  }

  async visibilityToggle(packageId: string) {
    const packageRecord = await this.packageRepo.findOne({
      where: { id: packageId },
    });
    if (!packageRecord)
      throw new HttpException('package not found', HttpStatus.NOT_FOUND);

    packageRecord.visibility = !packageRecord.visibility;
    return this.packageRepo.save(packageRecord);
  }
}
