import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { checkUpdateBody } from 'src/utils/check-partial-update.util';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { ServiceEntity } from 'src/service/service.entity';
import { PackageEntity } from './package.entity';
import { CreatePackageDto } from './dto/create-package.dto';
import { CurrencyEntity } from 'src/finance/currency.entity';
import { PackageDurationPriceEntity } from './package-duration-price.entity';
import { DurationEntity } from 'src/duration/durations.entity';
import { CreatePackageDuration } from './dto/create-package-duration.dto';
import { PaginationResponseDto } from 'src/utils/dto/pagination-resposne.dto';

@Injectable()
export class PackageService {
  constructor(
    @InjectRepository(PackageEntity)
    private packageRepo: Repository<PackageEntity>,

    @InjectRepository(PackageDurationPriceEntity)
    private packageDurationPriceRepo: Repository<PackageDurationPriceEntity>,

    @InjectRepository(DurationEntity)
    private durationRepo: Repository<DurationEntity>,

    @InjectRepository(InstituteBranchesEntity)
    private instituteBranchRepo: Repository<InstituteBranchesEntity>,

    @InjectRepository(ServiceEntity)
    private serviceRepo: Repository<ServiceEntity>,

    @InjectRepository(CurrencyEntity)
    private currencyRepo: Repository<CurrencyEntity>,
  ) {}

  async createPackage(user: JwtPayload, createPackageDto: CreatePackageDto) {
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

    const packageDurationDto = createPackageDto.packageDurations;

    await this.packageDurationChecker(packageDurationDto);
    const packageDurationPriceEntities =
      this.buildPackageDurationPriceEntity(packageDurationDto);
    const packageEntity = this.packageRepo.create({
      ...createPackageDto,
      owner: { id: user.id },
      instituteBranch: { id: createPackageDto.instituteBranchId },
      service: { id: createPackageDto.serviceId },
      durationPrices: packageDurationPriceEntities,
    });
    return await this.packageRepo.save(packageEntity);
  }

  buildPackageDurationPriceEntity(
    packageDurationArray: CreatePackageDuration[],
  ) {
    const finResult: PackageDurationPriceEntity[] = [];
    for (const item of packageDurationArray) {
      const packageDurationPriceEntity = this.packageDurationPriceRepo.create({
        duration: { id: item.durationId },
        currency: { id: item.currencyId },
        price: item.price,
      });

      finResult.push(packageDurationPriceEntity);
    }
    return finResult;
  }

  async packageDurationChecker(packageDurationArray: CreatePackageDuration[]) {
    for (const item of packageDurationArray) {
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

  async updatePackage(id: string, body: Partial<CreatePackageDto>) {
    checkUpdateBody(body);
    // this.checkPricesDiscount(body.discountPercentage, body.discountAmount);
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

  async getPublicPackages(
    limit: number,
    offset: number,
  ): Promise<PaginationResponseDto<PackageEntity>> {
    this.checkOffset(offset);
    const [items, total] = await this.packageRepo.findAndCount({
      select: {
        id: true,
        name: true,
        nameAr: true,
        description: true,
        descriptionAr: true,
        imgUrl: true,
        price: true,
        currency: true,
        instituteBranch: true,
        createdDate: true,
      },
      where: { visibility: true },
      relations: {
        currency: true,
        instituteBranch: {
          country: true,
          state: true,
          city: true,
          institute: true,
        },
        service: { category: true },
      },
      order: { createdDate: 'DESC' },
      take: limit,
      skip: offset - 1,
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async filterPackages(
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
    const qb = this.packageRepo
      .createQueryBuilder('package')
      .leftJoinAndSelect('package.instituteBranch', 'branch');
    // .leftJoinAndSelect('branch.country', 'country')
    // .leftJoinAndSelect('branch.state', 'state')
    // .leftJoinAndSelect('branch.city', 'city');

    if (filters.name) {
      qb.andWhere('(package.name ILIKE :name OR package.name_ar ILIKE :name)', {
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
