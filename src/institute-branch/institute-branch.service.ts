import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InstituteBranchesEntity } from './institute-branch.entity';
import { In, Repository } from 'typeorm';
import { CreateInstituteBranchDto } from './dto/create-institute-branch.dto';
import { LocationService } from '../location/location.service';
import { InstituteEntity } from '../institute/institute.entity';
@Injectable()
export class InstituteBranchesService {
  constructor(
    @InjectRepository(InstituteBranchesEntity)
    private branchRepository: Repository<InstituteBranchesEntity>,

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
      const branchEntity = this.branchRepository.create({
        ...branch,
        // country: { id: branch.countryId },
        // state: { id: branch.stateId },
        city: { id: branch.cityId },
        institute: { id: institute?.id },
      });
      branchesEntities.push(branchEntity);
    }
    return branchesEntities;
  }

  async getBranches(id: string) {
    return await this.branchRepository.find({
      where: { institute: { id: id } },
    });
  }

  async addBranch(instituteId: string, branches: CreateInstituteBranchDto[]) {
    const institute = await this.instituteRepository.findOne({
      where: { id: instituteId },
    });

    if (!institute) {
      throw new HttpException('Institute Not Founded', HttpStatus.NOT_FOUND);
    }

    const branchesEntities = this.createBranchesEntity(branches, institute);
    return await this.branchRepository.save(branchesEntities);
  }

  async getBranchesOfInstitute(instituteId: string) {
    return await this.branchRepository.find({
      where: { institute: { id: instituteId } },
    });
  }

  async getBranchesOfMultipleInstitutes(institutesIds: string[]) {
    return await this.branchRepository.find({
      where: { institute: { id: In(institutesIds) } },
    });
  }

  async deleteMultipleBranchesUsingInstituteId(institutes: string[]) {
    await this.branchRepository.softDelete({
      institute: { id: In(institutes) },
    });
  }

  async getCountriesOfInstitutes() {
    return (
      this.branchRepository
        .createQueryBuilder('branch')
        .leftJoinAndSelect('branch.country', 'country')
        .select('country.id')
        .addSelect('country.name')
        .addSelect('country.nameAr')
        // ...add any other columns you need
        .distinct(true)
        .getRawMany()
    );
  }
}
