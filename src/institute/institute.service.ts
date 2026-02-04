import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ILike, IsNull, Not, Repository } from 'typeorm';
import { InstituteEntity } from './institute.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateInstituteDto } from './dto/create-institute.dto';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { createMessageResponse } from '../utils/response-message.util';
import { ZohoService } from '../zoho/zoho.service';
import { checkUpdateBody } from '../utils/check-partial-update.util';
import { InstituteBranchesEntity } from '../institute-branch/institute-branch.entity';
import { InstituteBranchesService } from '../institute-branch/institute-branch.service';
import { CreateZohoAccountDto } from '../zoho/dto/create-zoho-account.dto';
import { DeleteInstitutesDto } from './dto/delete-multiple-institute.dto';
import { InstituteTypeEnum } from './institute-type.enum';
import { UploadAssetsService } from 'src/upload-assets/upload-assets.service';
import { PaginationResponseDto } from 'src/utils/dto/pagination-response.dto';
import { UpdateInstituteDto } from './dto/update-institute.dto';
import { UpdateInstituteBranchDto } from 'src/institute-branch/dto/update-institute-branch.dto';
import { plainToInstance } from 'class-transformer';
import { CreateInstituteBranchDto } from 'src/institute-branch/dto/create-institute-branch.dto';
import { validateSync } from 'class-validator';
import { CityEntity } from 'src/location/city.entity';

@Injectable()
export class InstituteService {
  constructor(
    @InjectRepository(InstituteEntity)
    private instituteRepository: Repository<InstituteEntity>,

    @InjectRepository(InstituteBranchesEntity)
    private branchRepository: Repository<InstituteBranchesEntity>,

    private readonly zohoService: ZohoService,
    private readonly branchesService: InstituteBranchesService,
    private readonly uploadAssetsService: UploadAssetsService,
  ) {}

  async getInstituteWithNameEvenIfDeleted(name: string) {
    return await this.instituteRepository.findOne({
      where: { name: name },
      withDeleted: true,
    });
  }

  private restoreDeletedInstitute(
    institute: InstituteEntity,
    user: JwtPayload,
  ) {
    return this.instituteRepository.create({
      ...institute,
      deletedDate: null,
      owner: { id: user.id },
    });
  }

  private handleExistingInstitute(
    existingInstitute: InstituteEntity,
    // logoUrl: string,
    user: JwtPayload,
  ) {
    if (existingInstitute.deletedDate) {
      return this.restoreDeletedInstitute(existingInstitute, user);
    }
    throw new HttpException(
      'Institute with this name already exists',
      HttpStatus.CONFLICT,
    );
  }

  private createNewInstitute(
    instituteInfo: CreateInstituteDto,

    user: JwtPayload,
    branches?: InstituteBranchesEntity[],
  ) {
    return this.instituteRepository.create({
      ...instituteInfo,
      branches: branches,
      owner: { id: user.id },
    });
  }

  logoChecker(logo: Express.Multer.File) {
    if (logo.mimetype != 'image/svg+xml') {
      throw new HttpException(
        `Only SVG files are allowed!`,
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async uploadLogo(instituteId: string, logo: Express.Multer.File) {
    if (!logo) {
      throw new HttpException(`logo not exist`, HttpStatus.BAD_REQUEST);
    }
    const instituteRecord = await this.instituteRepository.findOne({
      where: { id: instituteId },
    });

    if (!instituteRecord) {
      throw new HttpException(
        `the institute is not exist`,
        HttpStatus.BAD_REQUEST,
      );
    }

    console.log(instituteRecord);

    const logoUrl = (
      await this.uploadAssetsService.uploadInstituteLogo(
        logo,
        instituteRecord.name,
      )
    ).url;

    return await this.instituteRepository.update(
      { id: instituteId },
      { logoUrl: logoUrl },
    );
  }

  async createInstitute(instituteInfo: CreateInstituteDto, user: JwtPayload) {
    // console.log(logoUrl);

    const pendingInstitute = await this.preparePendingInstitute(
      instituteInfo,
      user,
    );
    // console.log(pendingInstitute);

    const instituteRecord =
      await this.instituteRepository.save(pendingInstitute);

    const accountData: CreateZohoAccountDto = {
      Account_Name: instituteRecord.name,
      Website: instituteRecord.website,
      Phone: '',
      Billing_City: '',
    };

    await this.zohoService.createAccount(accountData);

    return instituteRecord;
  }

  private async preparePendingInstitute(
    instituteInfo: CreateInstituteDto,
    user: JwtPayload,
  ) {
    const existingInstitute = await this.getInstituteWithNameEvenIfDeleted(
      instituteInfo.name,
    );
    if (existingInstitute) {
      return this.handleExistingInstitute(existingInstitute, user);
    }
    const branches = instituteInfo.branches
      ? this.branchesService.createBranchesEntity(instituteInfo.branches)
      : [];
    const i = this.createNewInstitute(instituteInfo, user, branches);
    return i;
  }

  async getInstitutes(
    limit: number,
    offset: number,
    searchString?: string,
    visibility?: boolean,
  ) {
    if (offset === 0) {
      throw new HttpException(
        `Offset must start with one`,
        HttpStatus.BAD_REQUEST,
      );
    }
    const [items, total] = await this.instituteRepository.findAndCount({
      where: {
        visibility: visibility,
        name: searchString ? ILike(`%${searchString}%`) : undefined,
      },
      take: limit, //10
      skip: (offset - 1) * limit, // 2
      order: { createdDate: 'DESC' },
      relations: { branches: { city: { country: true, state: true } } },
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getInstituteById(id: string) {
    return await this.instituteRepository.findOne({
      where: { id: id },
      relations: {
        owner: false,
        branches: { city: { country: true, state: true }, assets: true },
      },
    });
  }

  async deleteInstitute(id: string) {
    const institute = await this.instituteRepository.findOne({
      where: { id: id },
    });
    if (!institute) {
      throw new HttpException('Institute not found', HttpStatus.NOT_FOUND);
    }
    await this.instituteRepository.softDelete(institute.id);
    return createMessageResponse('Institute deleted successfully');
  }

  async deleteMultipleInstitutes(deleteInstituteDto: DeleteInstitutesDto) {
    const ids = deleteInstituteDto.ids;
    await this.branchesService.deleteMultipleBranchesUsingInstituteId(ids);
    await this.instituteRepository.softDelete(ids);
    return createMessageResponse(
      `${ids.length} institutes deleted successfully`,
    );
  }

  async getDeletedInstitutes(): Promise<InstituteEntity[]> {
    return await this.instituteRepository.find({
      where: { deletedDate: Not(IsNull()) },
      withDeleted: true,
    });
  }

  // async updateInstitute(id: string, body: UpdateInstituteDto) {
  //   const { branches } = body;
  //   checkUpdateBody(body);
  //   const institute = await this.instituteRepository.findOne({
  //     where: { id: id },
  //     relations: { branches: true },
  //   });

  //   if (!institute) {
  //     throw new HttpException('Institute not found', HttpStatus.NOT_FOUND);
  //   }
  //   const updatedInstitute = Object.assign(institute, body);
  //   return await this.instituteRepository.save(updatedInstitute);
  // }

  // ... existing imports ...

  async updateInstitute(id: string, body: UpdateInstituteDto) {
    const { branches, ...instituteData } = body;
    console.log(branches);

    checkUpdateBody(body);

    const institute = await this.instituteRepository.findOne({
      where: { id },
      relations: { branches: { city: true } },
    });

    if (!institute) {
      throw new HttpException('Institute not found', HttpStatus.NOT_FOUND);
    }

    // Update institute itself
    Object.assign(institute, instituteData);

    // Handle branches
    // institute.branches = branches
    //   ? this.handleBranches(institute, branches)
    //   : undefined;
    if (branches) {
      const { newBranches, existingBranches } =
        this.splitBranchesToExistAndNotExist(branches);

      const createdBranches = this.handleCreatingBranches(newBranches);

      const { notTouchedBranches, updatedRecords } =
        this.handleUpdatingBranches(existingBranches, institute.branches);

      institute.branches = [
        ...createdBranches,
        ...updatedRecords,
        ...notTouchedBranches,
      ];
    }

    return await this.instituteRepository.save(institute);
  }

  // ... in InstituteService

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

  async getPartners() {
    return await this.instituteRepository.find({
      select: { id: true, name: true, logoUrl: true },
      where: { type: InstituteTypeEnum.PARTNER, visibility: true },
    });
  }
}
