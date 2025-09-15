import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InstituteEntity } from './institute.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateInstituteDto } from './dto/create-institute.dto';
import { JwtPayload } from 'src/auth/pyload/jwt.payload';
import id from 'zod/v4/locales/id.js';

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

  async getInstituteById(id: number) {
    return await this.instituteRepository.findOne({
      where: { id: id },
      relations: { owner: false },
    });
  }
}
