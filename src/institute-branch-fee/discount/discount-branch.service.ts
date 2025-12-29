import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DiscountBranchEntity } from './discount-branch.entity';
import { CreateDiscountBranchDto } from './dto/create-discount-branch.dto';
import { PaginationResponseDto } from 'src/utils/dto/pagination-resposne.dto';
import { UpdateDiscountBranchDto } from './dto/update-discount-branch.dto';

@Injectable()
export class DiscountBranchService {
  constructor(
    @InjectRepository(DiscountBranchEntity)
    private discountRepo: Repository<DiscountBranchEntity>,
  ) {}

  async createDiscount(createDiscountDto: CreateDiscountBranchDto) {
    const { startDate, endDate, percentage, instituteBranchId } =
      createDiscountDto;

    const discountEntity = this.discountRepo.create({
      percentage: percentage,
      startDate: startDate,
      endDate: endDate,
      instituteBranch: { id: instituteBranchId },
    });

    return await this.discountRepo.save(discountEntity);
  }

  async findDiscountsByInstitute(
    instituteBranchId: string,
    limit: number, // 10
    offset: number, // 1
  ) {
    const [items, total] = await this.discountRepo.findAndCount({
      where: { instituteBranch: { id: instituteBranchId } },
      take: limit,
      skip: (offset - 1) * limit,
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getDiscountById(id: string) {
    return await this.discountRepo.findOne({ where: { id } });
  }

  async updateDiscount(id: string, updateDiscountDto: UpdateDiscountBranchDto) {
    const isDiscountExist = await this.discountRepo.exists({
      where: { id: id },
    });
    if (!isDiscountExist) {
      throw new HttpException(`Discount Not Exist`, HttpStatus.BAD_REQUEST);
    }

    const discountEntity = this.discountRepo.create({
      id: id,
      ...updateDiscountDto,
    });

    return await this.discountRepo.save(discountEntity);
  }
}
