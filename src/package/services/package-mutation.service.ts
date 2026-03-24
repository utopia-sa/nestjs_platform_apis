import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ObjectLiteral, Repository } from 'typeorm';

import { PackageEntity } from '../entities/package.entity';
import { CourseEntity } from '../../course/course.entity';
import { AccommodationEntity } from '../../accommodation/accommodation.entity';
import { PackageDurationMapEntity } from '../entities/package-duration-map.entity';
import { AirportTransferFeeEntity } from '../../institute-branch-fee/airport-transfer/air-port-fee.entity';
import { TravelInsuranceFeeEntity } from '../../institute-branch-fee/travel-insurance/travel-insurance-fee.entity';
import { CourseFeeEntity } from '../../course/course-fee.entity';

import { CreatePackageDto } from '../dto/create-package.dto';
import { UpdatePackageDto } from '../dto/update-package.dto';
import { CreatePackageCourseFeeDto } from '../dto/create-package-course-fee.dto';
import { UpdatePackageCourseFeeDto } from '../dto/update-package-course-fee.dto';

@Injectable()
export class PackageMutationService {
  constructor(
    @InjectRepository(PackageEntity)
    private readonly packageRepo: Repository<PackageEntity>,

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

  async update(id: string, updatePackageDto: UpdatePackageDto) {
    const pkg = await this.packageRepo.findOne({
      where: { id: id },
      relations: { durationMaps: { courseFee: true, duration: true } },
    });
    if (!pkg) {
      throw new HttpException('Package not found', HttpStatus.NOT_FOUND);
    }

    const durationMap = pkg.durationMaps;
    const {
      courseId,
      accommodationId,
      airportFeeId,
      travelInsuranceFeeId,
      packageCourseFees,
      visibility,
    } = updatePackageDto;
    const packageEntity = this.packageRepo.create({
      id: pkg.id,
      visibility: visibility ?? pkg.visibility,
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
    const existingFees = packageDurationMapEntity;
    const updating: PackageDurationMapEntity[] = [];
    const creating: PackageDurationMapEntity[] = [];
    const matchedExistingIds = new Set<string>();

    for (const feeDto of packageCourseFees) {
      const { id: providedId, durationId, courseFeeId, ...otherData } = feeDto;

      const existingRecord = existingFees.find(
        (e) =>
          (providedId && e.id === providedId) || e.duration.id === durationId,
      );

      if (existingRecord) {
        matchedExistingIds.add(existingRecord.id);
        updating.push(
          this.packageDurationMapRepo.create({
            ...otherData,
            id: existingRecord.id,
            duration: { id: durationId || existingRecord.duration.id },
            courseFee: { id: courseFeeId || existingRecord.courseFee.id },
          }),
        );
      } else {
        creating.push(
          this.packageDurationMapRepo.create({
            ...otherData,
            duration: { id: durationId },
            courseFee: { id: courseFeeId },
          }),
        );
      }
    }

    const deleting = existingFees
      .filter((fee) => !matchedExistingIds.has(fee.id))
      .map((del) =>
        this.packageDurationMapRepo.create({
          id: del.id,
          deletedDate: new Date(),
        }),
      );

    return [...creating, ...updating, ...deleting];
  }

  async remove(id: string) {
    const pkg = await this.packageRepo.findOne({ where: { id } });
    if (!pkg)
      throw new HttpException('package not found', HttpStatus.NOT_FOUND);

    await this.packageRepo.softDelete({ id: pkg.id });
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
