import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DiscountBranchEntity } from './discount-branch.entity';
import { CreateDiscountBranchDto } from './dto/create-discount-branch.dto';
import { PaginationResponseDto } from '../../common/dto/pagination-response.dto';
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
    limit: number,
    offset: number,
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
    const discount = await this.discountRepo.findOne({ where: { id } });
    if (!discount) {
      throw new HttpException('Discount Not Found', HttpStatus.NOT_FOUND);
    }

    const { instituteBranchId, ...rest } = updateDiscountDto;
    Object.assign(discount, rest);

    if (instituteBranchId) {
      discount.instituteBranch = { id: instituteBranchId } as any;
    }

    return await this.discountRepo.save(discount);
  }

  async removeDiscount(id: string) {
    const discount = await this.discountRepo.findOne({ where: { id } });
    if (!discount) {
      throw new HttpException('Discount not found', HttpStatus.NOT_FOUND);
    }
    return await this.discountRepo.softDelete(discount.id);
  }

  async visibilityToggle(id: string) {
    const discountFee = await this.discountRepo.findOne({
      where: { id: id },
    });
    if (!discountFee)
      throw new HttpException('discount-Fee not found', HttpStatus.NOT_FOUND);

    discountFee.visibility = !discountFee.visibility;
    return this.discountRepo.save(discountFee);
  }
}
