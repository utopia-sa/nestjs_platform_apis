import { Injectable } from '@nestjs/common';
import { CreatePackageDto } from './dto/create-package.dto';
import { UpdatePackageDto } from './dto/update-package.dto';
import { PackageQueryService } from './services/package-query.service';
import { PackageMutationService } from './services/package-mutation.service';
import { JwtPayload } from 'src/auth/payload/jwt.payload';

@Injectable()
export class PackageService {
  constructor(
    private readonly packageQueryService: PackageQueryService,
    private readonly packageMutationService: PackageMutationService,
  ) {}

  async createPackage(createPackageDto: CreatePackageDto) {
    return await this.packageMutationService.createPackage(createPackageDto);
  }

  async findAll(limit: number, offset: number, visibility?: boolean) {
    return await this.packageQueryService.findAll(limit, offset, visibility);
  }

  async getFavoritePackagesOfUser(
    user: JwtPayload,
    limit: number,
    offset: number,
  ) {
    return await this.packageQueryService.getFavoritePackagesOfUser(
      user,
      limit,
      offset,
    );
  }

  async findOne(id: string) {
    return await this.packageQueryService.findOne(id);
  }

  async findByInstitute(
    id: string,
    limit: number,
    offset: number,
    visibility?: boolean,
  ) {
    return await this.packageQueryService.findByInstitute(
      id,
      limit,
      offset,
      visibility,
    );
  }

  async findByCourse(id: string, limit: number, offset: number) {
    return await this.packageQueryService.findByCourse(id, limit, offset);
  }

  async update(id: string, updatePackageDto: UpdatePackageDto) {
    return await this.packageMutationService.update(id, updatePackageDto);
  }

  async remove(id: string) {
    return await this.packageMutationService.remove(id);
  }

  async getPackageDurationForCourse(courseId: string) {
    return await this.packageQueryService.getPackageDurationForCourse(courseId);
  }

  async visibilityToggle(packageId: string) {
    return await this.packageMutationService.visibilityToggle(packageId);
  }
}
