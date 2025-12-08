import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { IsNull, Not, Repository } from 'typeorm';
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
import { PaginationResponseDto } from 'src/utils/dto/pagination-resposne.dto';

@Injectable()
export class InstituteService {
  constructor(
    @InjectRepository(InstituteEntity)
    private instituteRepository: Repository<InstituteEntity>,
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
    logoUrl: string,
    user: JwtPayload,
  ) {
    return this.instituteRepository.create({
      ...institute,
      deletedDate: null,
      logoUrl: logoUrl,
      owner: { id: user.id },
    });
  }

  private handleExistingInstitute(
    existingInstitute: InstituteEntity,
    logoUrl: string,
    user: JwtPayload,
  ) {
    if (existingInstitute.deletedDate) {
      return this.restoreDeletedInstitute(existingInstitute, logoUrl, user);
    }
    throw new HttpException(
      'Institute with this name already exists',
      HttpStatus.CONFLICT,
    );
  }

  private createNewInstitute(
    instituteInfo: CreateInstituteDto,
    logoUrl: string,
    user: JwtPayload,
    branches?: InstituteBranchesEntity[],
  ) {
    return this.instituteRepository.create({
      ...instituteInfo,
      branches: branches,
      logoUrl: logoUrl,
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

  async createInstitute(
    instituteInfo: CreateInstituteDto,
    user: JwtPayload,
    logo?: Express.Multer.File,
  ) {
    const logoUrl = logo
      ? (
          await this.uploadAssetsService.uploadInstituteLogo(
            logo,
            instituteInfo.name,
          )
        ).url
      : '';
    // console.log(logoUrl);

    const pendingInstitute = await this.preparePendingInstitute(
      instituteInfo,
      logoUrl,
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
    logoUrl: string,
    user: JwtPayload,
  ) {
    const existingInstitute = await this.getInstituteWithNameEvenIfDeleted(
      instituteInfo.name,
    );
    if (existingInstitute) {
      return this.handleExistingInstitute(existingInstitute, logoUrl, user);
    }
    const branches = instituteInfo.branches
      ? this.branchesService.createBranchesEntity(instituteInfo.branches)
      : [];
    const i = this.createNewInstitute(instituteInfo, logoUrl, user, branches);
    return i;
  }

  async getInstitutes(limit: number, offset: number) {
    if (offset === 0) {
      throw new HttpException(
        `Offset must start with one`,
        HttpStatus.BAD_REQUEST,
      );
    }
    const [items, total] = await this.instituteRepository.findAndCount({
      take: limit,
      skip: offset - 1,
      order: { createdDate: 'DESC' },
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getInstituteById(id: string) {
    return await this.instituteRepository.findOne({
      where: { id: id },
      relations: { owner: false },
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

  async updateInstitute(id: string, body: Partial<CreateInstituteDto>) {
    checkUpdateBody(body);
    const institute = await this.instituteRepository.findOne({
      where: { id: id },
    });

    if (!institute) {
      throw new HttpException('Institute not found', HttpStatus.NOT_FOUND);
    }
    const updatedInstitute = Object.assign(institute, body);
    return await this.instituteRepository.save(updatedInstitute);
  }

  async getPartners() {
    return await this.instituteRepository.find({
      select: { id: true, name: true, logoUrl: true },
      where: { type: InstituteTypeEnum.PARTNER, visibility: true },
    });
  }
}
