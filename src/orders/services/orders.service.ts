import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { OrderEntity } from '../orders.entity';
import { PaginationSearchDto } from '../../common/dto/pagination-search.dto';
import { PaginationResponseDto } from '../../common/dto/pagination-response.dto';

/**
 * Handles read operations for orders.
 */
@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly orderRepo: Repository<OrderEntity>,
  ) {}

  async getOrder(id: string) {
    return this.orderRepo.findOne({
      where: { id },
      relations: {
        course: { instituteBranch: { city: true } },
        package: true,
        courseFee: true,
        accommodation: {
          accommodationType: true,
          dietType: true,
          roomType: true,
          bathroomType: true,
        },
        airportFee: { type: true, airport: true },
        travelInsuranceFee: { travelInsurance: true },
        sessionalFees: { type: true },
        oneTimeFees: { type: true },
        user: true,
        rate: true,
      },
      withDeleted: true,
    });
  }

  async getAllOrders(query: PaginationSearchDto) {
    const { limit, offset, searchString } = query;
    const [items, total] = await this.orderRepo.findAndCount({
      take: limit,
      skip: (offset - 1) * limit,
      where: {
        course: {
          instituteBranch: {
            name: searchString
              ? ILike(`%${searchString.toLowerCase().trim()}%`)
              : undefined,
          },
          name: searchString
            ? ILike(`%${searchString.toLowerCase().trim()}%`)
            : undefined,
        },
      },
      relations: {
        course: { instituteBranch: true },
      },
      order: {
        createdDate: 'DESC',
      },
      withDeleted: true,
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getOrdersByInstituteBranch(
    instituteBranchId: string,
    query: PaginationSearchDto,
  ) {
    const { limit, offset, searchString } = query;
    const [items, total] = await this.orderRepo.findAndCount({
      take: limit,
      skip: (offset - 1) * limit,
      where: {
        course: {
          instituteBranch: {
            id: instituteBranchId,
            name: searchString
              ? ILike(`%${searchString.toLowerCase().trim()}%`)
              : undefined,
          },
          name: searchString
            ? ILike(`%${searchString.toLowerCase().trim()}%`)
            : undefined,
        },
      },
      relations: {
        package: true,
        course: true,
      },
      order: {
        createdDate: 'DESC',
      },
      withDeleted: true,
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }
}
