import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { IsNull, Not, Repository } from 'typeorm';
import { InstituteEntity } from './institute.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateInstituteDto } from './dto/create-institute.dto';
import { JwtPayload } from 'src/auth/pyload/jwt.payload';
import { createMessageResponse } from 'src/utils/response-message.util';

@Injectable()
export class InstituteService {
  constructor(
    @InjectRepository(InstituteEntity)
    private instituteRepository: Repository<InstituteEntity>,
  ) {}

  async createInstitute(instituteInfo: CreateInstituteDto, user: JwtPayload) {
    // console.log('user ', user);
    const isInstituteExist = await this.instituteRepository.findOne({
      where: { name: instituteInfo.name },
    });
    if (isInstituteExist) {
      throw new HttpException(
        'Institute with this name already exists',
        HttpStatus.CONFLICT,
      );
    }
    const institute: InstituteEntity = this.instituteRepository.create({
      ...instituteInfo,
      owner: { id: user.id },
      ownerName: user.username,
    });
    // console.log('institute entity', institute);
    return await this.instituteRepository.save(institute);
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
    console.log(institute);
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
    this.checkUpdateBody(body);
    const institute = await this.instituteRepository.findOne({
      where: { id: id },
    });

    if (!institute) {
      throw new HttpException('Institute not found', HttpStatus.NOT_FOUND);
    }
    const updatedInstitute = Object.assign(institute, body);
    return await this.instituteRepository.save(updatedInstitute);
  }

  checkUpdateBody(body: Partial<CreateInstituteDto>) {
    if (
      !body ||
      Object.keys(body).length === 0 ||
      Object.values(body).every((val) => val === undefined)
    ) {
      throw new HttpException(
        'At -- least one parameter must be provided to update.',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
