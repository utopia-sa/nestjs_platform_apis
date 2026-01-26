import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PartnerApplicationEntity } from './partner-application.entity';
import { ILike, Repository } from 'typeorm';
import { CreatePartnerApplicationDto } from './dto/create-partner-application.dto';
import { PaginationSearchDto } from 'src/utils/dto/common-dtos/query/compination/pagination-search.dto';
import { PaginationResponseDto } from 'src/utils/dto/pagination-response.dto';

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
