import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { ConsultationEntity } from './consultation.entity';
import { CreateConsultationDto } from './create-consultation.dto';
import { PaginationResponseDto } from '../utils/dto/pagination-response.dto';

@Injectable()
export class ConsultationService {
  constructor(
    @InjectRepository(ConsultationEntity)
    private consultationRep: Repository<ConsultationEntity>,
  ) {}

  async addNewConsolation(dto: CreateConsultationDto) {
    const consultation = this.consultationRep.create({
      ...dto,
      category: { id: dto.AdmissionId },
    });
    return await this.consultationRep.save(consultation);
  }

  async getAll(
    limit: number,
    offset: number,
    searchString?: string,
    visibility?: boolean,
  ) {
    const [items, total] = await this.consultationRep.findAndCount({
      where: {
        fullName: searchString ? ILike(`% ${searchString} %`) : undefined,
        visibility: visibility,
      },
      take: limit, //10
      skip: (offset - 1) * limit, // 2
      order: { createdDate: 'DESC' },
    });

    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getById(id: string) {
    return await this.consultationRep.findOne({ where: { id } });
  }
}

// async removeConsultation(id: string){
//     const consultation = await this.consultationRep.findOne(id);

// }
