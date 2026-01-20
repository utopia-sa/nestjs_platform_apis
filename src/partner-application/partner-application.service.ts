import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PartnerApplicationEntity } from './partner-application.entity';
import { Repository } from 'typeorm';
import { CreatePartnerApplicationDto } from './dto/create-partner-application.dto';

@Injectable()
export class PartnerApplicationService {
  constructor(
    @InjectRepository(PartnerApplicationEntity)
    private partnerRepository: Repository<PartnerApplicationEntity>,
  ) {}

  create(createDto: CreatePartnerApplicationDto) {
    const application = this.partnerRepository.create(createDto);
    return this.partnerRepository.save(application);
  }

  findAll() {
    return this.partnerRepository.find();
  }

  //   findOne(id: number) {
  //     return this.partnerRepository.findOneBy({ id });
  //   }

  //   async update(id: number, updateDto: UpdatePartnerApplicationDto) {
  //     await this.partnerRepository.update(id, updateDto);
  //     return this.partnerRepository.findOneBy({ id });
  //   }

  //   remove(id: number) {
  //     return this.partnerRepository.delete(id);
  //   }
}
