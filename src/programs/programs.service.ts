import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateProgramDto } from './dto/create-program.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ProgramEntity } from './program.entity';
import { Repository } from 'typeorm';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { checkUpdateBody } from 'src/utils/check-partial-update.util';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { ServiceEntity } from 'src/service/service.entity';

@Injectable()
export class ProgramsService {
  constructor(
    @InjectRepository(ProgramEntity)
    private programRepo: Repository<ProgramEntity>,

    @InjectRepository(InstituteBranchesEntity)
    private instituteBranchRepo: Repository<InstituteBranchesEntity>,

    @InjectRepository(ServiceEntity)
    private serviceRepo: Repository<ServiceEntity>,
  ) {}

  async createProgram(user: JwtPayload, createProgramDto: CreateProgramDto) {
    const isInstituteBranchExist = await this.instituteBranchRepo.existsBy({
      id: createProgramDto.instituteBranchId,
    });
    if (!isInstituteBranchExist) {
      throw new HttpException(`Institute Not Exist`, HttpStatus.BAD_REQUEST);
    }

    const isServiceExist = await this.serviceRepo.existsBy({
      id: createProgramDto.serviceId,
    });
    if (!isServiceExist) {
      throw new HttpException(`Service Not Exist`, HttpStatus.BAD_REQUEST);
    }
    const programEntity = this.programRepo.create({
      ...createProgramDto,
      owner: { id: user.id },
      instituteBranch: { id: createProgramDto.instituteBranchId },
      service: { id: createProgramDto.serviceId },
    });
    return await this.programRepo.save(programEntity);
  }

  async updateProgram(id: string, body: Partial<CreateProgramDto>) {
    checkUpdateBody(body);
    const program = await this.programRepo.findOne({
      where: { id: id },
    });

    if (!program) {
      throw new HttpException('Program not found', HttpStatus.NOT_FOUND);
    }
    const updatedInstitute = Object.assign(program, body);
    return await this.programRepo.save(updatedInstitute);
  }
}
