import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { checkUpdateBody } from 'src/utils/check-partial-update.util';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { ServiceEntity } from 'src/service/service.entity';
import { packageEntity } from './package.entity';
import { CreatePackageDto } from './dto/create-package.dto';

@Injectable()
export class PackageService {
  constructor(
    @InjectRepository(packageEntity)
    private packageRepo: Repository<packageEntity>,

    @InjectRepository(InstituteBranchesEntity)
    private instituteBranchRepo: Repository<InstituteBranchesEntity>,

    @InjectRepository(ServiceEntity)
    private serviceRepo: Repository<ServiceEntity>,
  ) {}

  async createPackage(user: JwtPayload, createPackageDto: CreatePackageDto) {
    this.checkPricesDiscount(
      createPackageDto.discountPercentage,
      createPackageDto.discountAmount,
    );
    const isInstituteBranchExist = await this.instituteBranchRepo.existsBy({
      id: createPackageDto.instituteBranchId,
    });
    if (!isInstituteBranchExist) {
      throw new HttpException(`Institute Not Exist`, HttpStatus.BAD_REQUEST);
    }

    const isServiceExist = await this.serviceRepo.existsBy({
      id: createPackageDto.serviceId,
    });
    if (!isServiceExist) {
      throw new HttpException(`Service Not Exist`, HttpStatus.BAD_REQUEST);
    }
    const packageEntity = this.packageRepo.create({
      ...createPackageDto,
      owner: { id: user.id },
      instituteBranch: { id: createPackageDto.instituteBranchId },
      service: { id: createPackageDto.serviceId },
    });
    return await this.packageRepo.save(packageEntity);
  }

  async updatePackage(id: string, body: Partial<CreatePackageDto>) {
    checkUpdateBody(body);
    this.checkPricesDiscount(body.discountPercentage, body.discountAmount);
    const Package = await this.packageRepo.findOne({
      where: { id: id },
    });

    if (!Package) {
      throw new HttpException('Package not found', HttpStatus.NOT_FOUND);
    }
    const updatedInstitute = Object.assign(Package, body);
    return await this.packageRepo.save(updatedInstitute);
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

  async getPackages() {
    return await this.packageRepo.find();
  }
}
