import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { IsNull, Not, Repository } from 'typeorm';
import { InstituteEntity } from './institute.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateInstituteDto } from './dto/create-institute.dto';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { createMessageResponse } from 'src/utils/response-message.util';
import { ZohoService } from 'src/zoho/zoho.service';
import { checkUpdateBody } from 'src/utils/check-partial-update.util';
import { LocationService } from 'src/location/location.service';
import { CountryEntity } from 'src/location/country.entity';

@Injectable()
export class InstituteService {
  constructor(
    @InjectRepository(InstituteEntity)
    private instituteRepository: Repository<InstituteEntity>,
    private readonly zohoService: ZohoService,
    private readonly locationService: LocationService,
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
    countryRecord: CountryEntity,
    user: JwtPayload,
  ) {
    return this.instituteRepository.create({
      ...instituteInfo,
      country: countryRecord,
      owner: { id: user.id },
    });
  }

  async createInstitute(instituteInfo: CreateInstituteDto, user: JwtPayload) {
    const existingInstitute = await this.getInstituteWithNameEvenIfDeleted(
      instituteInfo.name,
    );

    // FIX: Only fetch countryRecord when creating a NEW institute.
    const countryRecord = !existingInstitute
      ? await this.locationService.getCountryRecord(instituteInfo.country)
      : null;
    // if (!existingInstitute && !countryRecord) {
    //   throw new HttpException('', HttpStatus.BAD_REQUEST);
    // }

    let pendingInstitute;
    if (existingInstitute) {
      pendingInstitute = this.handleExistingInstitute(existingInstitute, user);
    } else {
      if (!countryRecord) {
        throw new HttpException('Invalid country', HttpStatus.BAD_REQUEST);
      }
      pendingInstitute = this.createNewInstitute(
        instituteInfo,
        countryRecord,
        user,
      );
    }

    const instituteRecord =
      await this.instituteRepository.save(pendingInstitute);

    await this.zohoService.createAccount({
      Account_Name: instituteRecord.name,
      Website: instituteRecord.website,
      Phone: instituteRecord.phone,
      Billing_City: instituteRecord.city,
    });

    return instituteRecord;
  }

  async getInstitutes() {
    return await this.instituteRepository.find();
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
}
