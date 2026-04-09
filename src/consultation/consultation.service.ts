import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { ConsultationEntity } from './consultation.entity';
import { CreateConsultationDto } from './dto/create-consultation.dto';
import { PaginationResponseDto } from '../utils/dto/pagination-response.dto';
import { CreateConsultationReplyDto } from './dto/create-consultation-reply.dto';
import { ConsultationReplyEntity } from './sub-entitites/reply.entity';
import { JwtPayload } from '../auth/payload/jwt.payload';

@Injectable()
export class ConsultationService {
  constructor(
    @InjectRepository(ConsultationEntity)
    private consultationRep: Repository<ConsultationEntity>,

    @InjectRepository(ConsultationReplyEntity)
    private consultationReplyRep: Repository<ConsultationReplyEntity>,
  ) {}

  async addNewConsolation(dto: CreateConsultationDto) {
    const consultation = this.consultationRep.create({
      ...dto,
      category: { id: dto.AdmissionId },
    });
    return await this.consultationRep.save(consultation);
  }

  async addConsolationReply(
    user: JwtPayload,
    consultationId: string,
    dto: CreateConsultationReplyDto,
  ) {
    const userId = user.id;
    const consultationRecord = await this.consultationRep.findOne({
      where: { id: consultationId },
      relations: { replies: true },
    });
    if (!consultationRecord) {
      throw new HttpException(`Consultation Not Exist`, HttpStatus.NOT_FOUND);
    }

    const consultationReply = this.consultationReplyRep.create({
      ...dto,
      consultation: { id: consultationId },
      repliedBy: { id: userId },
    });
    consultationRecord.replies.push(consultationReply);
    consultationRecord.isReplied = true;
    return await this.consultationRep.save(consultationRecord);
  }

  async getAll(limit: number, offset: number, searchString?: string) {
    const [items, total] = await this.consultationRep.findAndCount({
      where: {
        fullName: searchString ? ILike(`% ${searchString} %`) : undefined,
        // visibility: visibility,
      },
      relations: { category: true },
      take: limit, //10
      skip: (offset - 1) * limit, // 2
      order: { createdDate: 'DESC' },
    });

    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getById(id: string) {
    return await this.consultationRep.findOne({
      where: { id },
      relations: { replies: { repliedBy: { userPlatforms: { profile: true, platform: true } } } },
    });
  }
}

// async removeConsultation(id: string){
//     const consultation = await this.consultationRep.findOne(id);

// }
