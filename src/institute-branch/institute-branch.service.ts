import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectEntityManager, InjectRepository } from '@nestjs/typeorm';
import { InstituteBranchesEntity } from './institute-branch.entity';
import { EntityManager, ILike, In, Repository } from 'typeorm';
import { CreateInstituteBranchDto } from './dto/create-institute-branch.dto';
// import { LocationService } from '../location/location.service';
import { InstituteEntity } from '../institute/institute.entity';
import { PaginationResponseDto } from '../common/dto/pagination-response.dto';
import { cascadeSoftDelete } from '../utils/typeorm/cascade-soft-delete.util';
import { buildCascadeRelationsObjectFromManager } from '../utils/typeorm/nested-relations.utils';
import { LocationService } from '../location/location.service';

@Injectable()
export class InstituteBranchesService {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
    @InjectRepository(InstituteBranchesEntity)
    private instituteBranchRepo: Repository<InstituteBranchesEntity>,

    @InjectRepository(InstituteEntity)
    private instituteRepository: Repository<InstituteEntity>,

    private readonly locationService: LocationService,
  ) {}

  createBranchesEntity(
    branchesInfo: CreateInstituteBranchDto[],
    institute?: InstituteEntity,
  ) {
    const branchesEntities: InstituteBranchesEntity[] = [];

    for (const branch of branchesInfo) {
      const branchEntity = this.instituteBranchRepo.create({
        ...branch,
        city: { id: branch.cityId },
        institute: institute ? { id: institute?.id } : undefined,
      });
      branchesEntities.push(branchEntity);
    }
    return branchesEntities;
  }

  async getBranch(id: string) {
    return await this.instituteBranchRepo.findOne({
      where: { id },
      relations: {
        assets: true,
        videos: true,
        city: { country: true },
        courses: { fees: { currency: true } },
        accommodations: {
          accommodationType: true,
          roomType: true,
          bathroomType: true,
          dietType: true,
          underAgeSupplementFee: { currency: true },
          fees: { currency: true },
        },
        oneTimeFees: { type: true, currency: true },
        sessionalFee: { type: true, currency: true },
        travelInsurances: { fees: { currency: true } },
        airportFees: { airport: true, type: true, currency: true },
        discounts: true,
      },
      order: {
        accommodations: { accommodationType: { sortNumber: 'ASC' } },
        assets: { sortableKey: 'ASC' },
        videos: { createdDate: 'ASC' },
      },
    });
  }

  async getAllBranches(
    branchId: string,
    limit: number,
    offset: number,
    searchString?: string,
    visibility?: boolean,
  ) {
    const where = searchString
      ? { name: ILike(`%${searchString}%`), visibility: visibility }
      : { visibility: visibility };
    const [items, total] = await this.instituteBranchRepo.findAndCount({
      take: limit,
      skip: (offset - 1) * limit,
      order: { name: 'ASC' },
      where: { institute: { id: branchId }, ...where },
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async addBranch(instituteId: string, branches: CreateInstituteBranchDto[]) {
    const institute = await this.instituteRepository.findOne({
      where: { id: instituteId },
    });

    if (!institute) {
      throw new HttpException('Institute Not Founded', HttpStatus.NOT_FOUND);
    }

    const branchesEntities = this.createBranchesEntity(branches, institute);
    return await this.instituteBranchRepo.save(branchesEntities);
  }

  async getBranchesOfInstitute(instituteId: string) {
    return await this.instituteBranchRepo.find({
      where: { institute: { id: instituteId } },
    });
  }

  async getBranchesOfMultipleInstitutes(institutesIds: string[]) {
    return await this.instituteBranchRepo.find({
      where: { institute: { id: In(institutesIds) } },
    });
  }

  async deleteMultipleBranchesUsingInstituteId(institutes: string[]) {
    await this.instituteBranchRepo.softDelete({
      institute: { id: In(institutes) },
    });
  }

  async getCountriesOfInstitutes() {
    return this.instituteBranchRepo
      .createQueryBuilder('branch')
      .leftJoinAndSelect('branch.country', 'country')
      .select('country.id')
      .addSelect('country.name')
      .addSelect('country.nameAr')
      .distinct(true)
      .getRawMany();
  }

  async visibilityToggle(instituteBranchId: string) {
    const instituteBranch = await this.instituteBranchRepo.findOne({
      where: { id: instituteBranchId },
    });
    if (!instituteBranch)
      throw new HttpException(
        'institute Branch not found',
        HttpStatus.NOT_FOUND,
      );

    instituteBranch.visibility = !instituteBranch.visibility;
    return this.instituteBranchRepo.save(instituteBranch);
  }

  async deleteBranch(id: string) {
    const relations = buildCascadeRelationsObjectFromManager(
      this.entityManager,
      InstituteBranchesEntity,
    );

    const branch = await this.instituteBranchRepo.findOne({
      where: { id: id },
      relations: relations,
    });
    if (!branch) {
      throw new HttpException(`Branch Not Founded`, HttpStatus.BAD_REQUEST);
    }
    await cascadeSoftDelete(this.entityManager, branch);

    return { message: 'Branch Has been Deleted With All Its items' };
  }
}
