import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PartnerApplicationEntity } from './partner-application.entity';
import { ILike, Repository } from 'typeorm';
import { CreatePartnerApplicationDto } from './dto/create-partner-application.dto';
import { PaginationSearchDto } from 'src/utils/dto/common-dtos/query/compination/pagination-search.dto';
import { PaginationResponseDto } from 'src/utils/dto/pagination-response.dto';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { CreatePartnerApplicationReplyDto } from './dto/reply.dto';
import { PartnerApplicationReplyEntity } from './partner-application-reply.entity';

@Injectable()
export class PartnerApplicationService {
  constructor(
    @InjectRepository(PartnerApplicationEntity)
    private partnerRepository: Repository<PartnerApplicationEntity>,

    @InjectRepository(PartnerApplicationReplyEntity)
    private partnerReplyRepository: Repository<PartnerApplicationReplyEntity>,
  ) {}

  create(createDto: CreatePartnerApplicationDto) {
    const application = this.partnerRepository.create(createDto);
    return this.partnerRepository.save(application);
  }

  async findAll(queryParams: PaginationSearchDto) {
    const { searchString, limit, offset } = queryParams;
    const [items, total] = await this.partnerRepository.findAndCount({
      where: {
        instituteName: searchString ? ILike(`%${searchString}%`) : undefined,
      },
      take: limit, //10
      skip: (offset - 1) * limit, // 2
      order: { createdDate: 'DESC' },
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  findOne(id: string) {
    return this.partnerRepository.findOneBy({ id });
  }

  async addPartnerApplicationReply(
    user: JwtPayload,
    applicationId: string,
    dto: CreatePartnerApplicationReplyDto,
  ) {
    if (!applicationId)
      throw new HttpException(
        `Application Id Is Required`,
        HttpStatus.BAD_REQUEST,
      );

    const { id: userId } = user;

    const applicationRecord = await this.partnerRepository.findOne({
      where: { id: applicationId },
      relations: { replies: true },
    });

    if (!applicationRecord) {
      throw new HttpException(
        `Partner Application Not Exist`,
        HttpStatus.NOT_FOUND,
      );
    }

    const applicationReply = this.partnerReplyRepository.create({
      ...dto,
      partnerApplication: { id: applicationId },
      repliedBy: { id: userId },
    });
    applicationRecord.isReplied = true;
    applicationRecord.replies.push(applicationReply);
    return await this.partnerRepository.save(applicationRecord);
  }

  //   async update(id: number, updateDto: UpdatePartnerApplicationDto) {
  //     await this.partnerRepository.update(id, updateDto);
  //     return this.partnerRepository.findOneBy({ id });
  //   }

  //   remove(id: number) {
  //     return this.partnerRepository.delete(id);
  //   }
}
