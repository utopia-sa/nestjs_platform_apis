import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';

import { InstituteBranchesEntity } from '../../institute-branch/institute-branch.entity';
import { UpdateInstituteBranchDto } from '../../institute-branch/dto/update-institute-branch.dto';
import { CreateInstituteBranchDto } from '../../institute-branch/dto/create-institute-branch.dto';
import { CityEntity } from '../../location/entitites/city.entity';
import { InstituteEntity } from '../institute.entity';

@Injectable()
export class InstituteBranchHandlerService {
  constructor(
    @InjectRepository(InstituteBranchesEntity)
    private readonly branchRepository: Repository<InstituteBranchesEntity>,
  ) {}

  handleCreatingBranches(newBranches: UpdateInstituteBranchDto[]) {
    const newBranchEntities: InstituteBranchesEntity[] = [];
    for (const branch of newBranches) {
      const dtoInstance = plainToInstance(CreateInstituteBranchDto, branch);
      const errors = validateSync(dtoInstance);
      if (errors.length > 0) {
        const messages = errors
          .map((error) => Object.values(error.constraints || {}))
          .flat();

        throw new HttpException(messages, HttpStatus.BAD_REQUEST);
      }

      newBranchEntities.push(
        this.branchRepository.create({
          ...branch,
          city: { id: branch.cityId },
        }),
      );
    }
    return newBranchEntities;
  }

  handleUpdatingBranches(
    updateBranches: UpdateInstituteBranchDto[],

    existingBranches: InstituteBranchesEntity[],
  ) {
    const updatedRecords: InstituteBranchesEntity[] = [];

    const existingBranchesMap = new Map(
      existingBranches.map((branch) => [branch.id, branch]),
    );

    for (const branchInfoToBeUpdated of updateBranches) {
      if (branchInfoToBeUpdated.id) {
        const existingBranch = existingBranchesMap.get(
          branchInfoToBeUpdated.id,
        );

        if (existingBranch) {
          Object.assign(existingBranch, branchInfoToBeUpdated);
          if (branchInfoToBeUpdated.cityId) {
            existingBranch.city.id = branchInfoToBeUpdated.cityId;
          }
          updatedRecords.push({
            ...existingBranch,
            city: branchInfoToBeUpdated.cityId
              ? ({ id: branchInfoToBeUpdated.cityId } as CityEntity)
              : existingBranch.city,
            // ...(branchInfoToBeUpdated.cityId
            //   ? { cityId: existingBranch.city.id }
            //   : undefined),
          });
          existingBranchesMap.delete(branchInfoToBeUpdated.id);
        }
      }
    }
    const notTouchedBranches = Array.from(existingBranchesMap.values());
    return { notTouchedBranches, updatedRecords };
  }

  splitBranchesToExistAndNotExist(branches: UpdateInstituteBranchDto[]) {
    const newBranches: UpdateInstituteBranchDto[] = [];
    const existingBranches: UpdateInstituteBranchDto[] = [];
    for (const branch of branches) {
      if (!branch.id) {
        newBranches.push(branch);
      } else {
        existingBranches.push(branch);
      }
    }

    return { newBranches, existingBranches };
  }

  handleBranches(
    institute: InstituteEntity,
    branches: UpdateInstituteBranchDto[],
  ) {
    const existingBranchesMap = new Map(
      institute.branches.map((branch) => [branch.id, branch]),
    );

    const updatedOrCreatedBranches: InstituteBranchesEntity[] = [];
    for (const branch of branches) {
      if (!branch.id) {
        const createdEntity = this.branchRepository.create({
          ...branch,
          institute: { id: institute.id },
        });
        updatedOrCreatedBranches.push(createdEntity);
      }
      if (branch.id) {
        const existingBranch = existingBranchesMap.get(branch.id);

        if (existingBranch) {
          Object.assign(existingBranch, branch);
          updatedOrCreatedBranches.push(existingBranch);
        } else {
          continue;
        }
      }
    }

    return updatedOrCreatedBranches;
  }
}
