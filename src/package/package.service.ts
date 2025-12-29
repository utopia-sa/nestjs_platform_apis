import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreatePackageDto } from './dto/create-package.dto';
import { UpdatePackageDto } from './dto/update-package.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { PackageEntity } from './entities/package.entity';
import { Repository } from 'typeorm';
import { CourseEntity } from 'src/course/course.entity';
import { AccommodationEntity } from 'src/accommodation/accommodation.entity';
import { PaginationResponseDto } from 'src/utils/dto/pagination-resposne.dto';
import { PackageCourseFeeEntity } from './entities/package-course-fee.entity';
import { CreatePackageCourseFeeDto } from './dto/create-package-course-fee.dto';
// import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';

@Injectable()
export class PackageService {
  constructor(
    @InjectRepository(PackageEntity)
    private readonly packageRepo: Repository<PackageEntity>,

    @InjectRepository(PackageCourseFeeEntity)
    private readonly packageCourseFeeRepo: Repository<PackageCourseFeeEntity>,

    @InjectRepository(CourseEntity)
    private readonly courseRepo: Repository<CourseEntity>,

    @InjectRepository(AccommodationEntity)
    private readonly accommodationRepo: Repository<AccommodationEntity>,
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
    });
    if (!course) {
      throw new HttpException('courses not found', HttpStatus.NOT_FOUND);
    }

    const accommodation = await this.accommodationRepo.findOne({
      where: { id: accommodationId },
    });
    if (!accommodation) {
      throw new HttpException('accommodation not found', HttpStatus.NOT_FOUND);
    }

    const pkg = this.packageRepo.create({
      ...createPackageDto,
      course: { id: courseId },
      accommodation: { id: accommodationId },
      airportFee: { id: airportFeeId },
      travelInsuranceFee: { id: travelInsuranceFeeId },
      packageCourseFees: packageCourseFees
        ? this.createPackageCourseFeesEntity(packageCourseFees)
        : undefined,
    });
    return await this.packageRepo.save(pkg);
  }

  createPackageCourseFeesEntity(
    packageCourseFees: CreatePackageCourseFeeDto[],
  ) {
    const packageCourseFeesEntities: PackageCourseFeeEntity[] = [];
    for (const packageCourse of packageCourseFees) {
      const packageEntity = this.packageCourseFeeRepo.create({
        courseFee: { id: packageCourse.courseFeeId },
      });
      packageCourseFeesEntities.push(packageEntity);
    }
    return packageCourseFeesEntities;
  }

  async findAll(limit: number, offset: number) {
    const [items, total] = await this.packageRepo.findAndCount({
      relations: { course: true, accommodation: true },
      order: { createdDate: 'ASC' },
      take: limit,
      skip: (offset - 1) * limit,
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async findOne(id: string) {
    const pkg = await this.packageRepo.findOne({
      where: { id: id },
      relations: { course: true, accommodation: true },
    });

    if (!pkg)
      throw new HttpException('Package not found', HttpStatus.NOT_FOUND);
    return pkg;
  }

  async findByInstitute(id: string, limit: number, offset: number) {
    const [items, total] = await this.packageRepo.findAndCount({
      where: { course: { instituteBranch: { id } } },
      relations: { course: true, accommodation: true },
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
    const pkg = await this.findOne(id);
    if (!pkg)
      throw new HttpException('Package not found', HttpStatus.NOT_FOUND);
    Object.assign(pkg, updatePackageDto);
    return await this.packageRepo.save(pkg);
  }

  async remove(id: string) {
    const pkg = await this.findOne(id);
    if (!pkg)
      throw new HttpException('package not found', HttpStatus.NOT_FOUND);

    await this.packageRepo.softDelete({ id: pkg.id });
  }
}
