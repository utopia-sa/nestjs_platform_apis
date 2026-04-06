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
        package: true,
        user: true,
        rate: true,
        courseDetail: {
          course: { instituteBranch: { city: true } },
          courseFee: true,
        },
        accommodationDetail: {
          accommodation: {
            accommodationType: true,
            dietType: true,
            roomType: true,
            bathroomType: true,
          },
        },
        underAgeAccDetail: {
          underAgeAccommodation: true,
        },
        airportDetail: {
          airportFee: { type: true, airport: true },
        },
        travelInsDetail: {
          travelInsurance: true,
          travelInsuranceFee: true,
        },
        sessionalDetails: {
          sessionalFee: { type: true },
        },
        oneTimeDetails: {
          oneTimeFee: { type: true },
        },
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
        clientFullName: searchString
          ? ILike(`%${searchString.toLowerCase().trim()}%`)
          : undefined,
      },
      relations: {
        courseDetail: true,
        accommodationDetail: true,
        underAgeAccDetail: true,
        airportDetail: true,
        travelInsDetail: true,
        sessionalDetails: true,
        oneTimeDetails: true,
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
        clientFullName: searchString
          ? ILike(`%${searchString.toLowerCase().trim()}%`)
          : undefined,
      },
      relations: {
        package: true,
        courseDetail: true,
        accommodationDetail: true,
        underAgeAccDetail: true,
        airportDetail: true,
        travelInsDetail: true,
        sessionalDetails: true,
        oneTimeDetails: true,
      },
      order: {
        createdDate: 'DESC',
      },
      withDeleted: true,
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }
}
