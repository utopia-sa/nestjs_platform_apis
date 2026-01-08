import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ConsultationEntity } from './consultation.entity';
import { Repository, ILike } from 'typeorm';
import { CreateConsultationDto } from './create-consultation.dto';
import { PaginationResponseDto } from 'src/utils/dto/pagination-resposne.dto';

@Injectable()
export class ConsultationService {
  constructor(
    @InjectRepository(ConsultationEntity)
    private consultationRep: Repository<ConsultationEntity>,
  ) {}

  async addNewConsolation(dto: CreateConsultationDto) {
    const consultation = this.consultationRep.create(dto);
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
}

// async removeConsultation(id: string){
//     const consultation = await this.consultationRep.findOne(id);

// }
