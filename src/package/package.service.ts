import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreatePackageDto } from './dto/create-package.dto';
import { UpdatePackageDto } from './dto/update-package.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { PackageEntity } from './entities/package.entity';
import { Repository, In } from 'typeorm';
import { CourseEntity } from 'src/course/course.entity';
import { AccommodationEntity } from 'src/accommodation/accommodation.entity';
// import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';

@Injectable()
export class PackageService {
  constructor(
    @InjectRepository(PackageEntity)
    private readonly packageRepo: Repository<PackageEntity>,
    @InjectRepository(CourseEntity)
    private readonly courseRepo: Repository<CourseEntity>,
    @InjectRepository(AccommodationEntity)
    private readonly accommodationRepo: Repository<AccommodationEntity>,
    // @InjectRepository(InstituteBranchesEntity)
    // private readonly branchRepo: Repository<InstituteBranchesEntity>,
  ) { }

  async createPackage(createPackageDto: CreatePackageDto) {

    // const branch = await this.branchRepo.findOne({ where: { id: createPackageDto.branch } });
    // if (!branch) throw new HttpException('Branch not found', HttpStatus.NOT_FOUND);

    const course = await this.courseRepo.findOne({ where: { id: createPackageDto.course } });
    if (!course) throw new HttpException('courses not found', HttpStatus.NOT_FOUND);

    const accommodation = await this.accommodationRepo.findOne({ where: { id: createPackageDto.accommodation } });
    if (!accommodation) throw new HttpException('courses not found', HttpStatus.NOT_FOUND);

    // const { branchId, courseId, accommodationId, ...packageData } = createPackageDto;
    const pkg = this.packageRepo.create({
      ...createPackageDto,
      course,
      accommodation
    });
    return await this.packageRepo.save(pkg);
  }

  async findAll() {
    return await this.packageRepo.find({
      relations: ['course', 'accommodation'],
    });
  }

  async findOne(id: string) {
    const pkg = await this.packageRepo.findOne({
      where: { id: id },
      relations: ['course', 'accommodation'],
    });

    if (!pkg) throw new HttpException('Package not found', HttpStatus.NOT_FOUND);
    return pkg;
  }

  async update(id: string, updatePackageDto: UpdatePackageDto) {
    const pkg = await this.findOne(id);
    if (!pkg) throw new HttpException('Package not found', HttpStatus.NOT_FOUND);
    Object.assign(pkg, UpdatePackageDto);
    return await this.packageRepo.save(pkg);

  }

  async remove(id: string) {
    const pkg = await this.findOne(id);
    if (!pkg) throw new HttpException('package not found', HttpStatus.NOT_FOUND)
    // exception
    // change to soft delete 
    await this.packageRepo.softDelete({ id: pkg.id });
  }
}