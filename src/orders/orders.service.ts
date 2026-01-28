import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { OrderEntity } from './orders.entity';
import { ILike, Repository } from 'typeorm';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { CreatePackageOrderDto } from './dto/create-package-order.dto';
import { PaginationSearchDto } from 'src/utils/dto/common-dtos/query/compination/pagination-search.dto';
import { PaginationResponseDto } from 'src/utils/dto/pagination-response.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(OrderEntity)
    private orderRepo: Repository<OrderEntity>,
  ) {}

  async createPackageOrderDto(
    userInfo: JwtPayload,
    createPackageOrderDto: CreatePackageOrderDto,
  ) {
    console.log(userInfo);
    if (userInfo) {
      createPackageOrderDto.clientFullName = userInfo.name;
      createPackageOrderDto.clientEmail = userInfo.email;
      createPackageOrderDto.clientPhone = userInfo.phone;
    } else {
      if (
        !createPackageOrderDto.clientFullName ||
        !createPackageOrderDto.clientEmail ||
        !createPackageOrderDto.clientPhone
      ) {
        throw new HttpException(
          `Invalid Client Information`,
          HttpStatus.BAD_REQUEST,
        );
      }
    }

    const {
      packageContainer,
      course,
      duration,

      accommodation,
      travelInsurance,
      airport,

      sessional,
      oneTime,
      fromCurrency,
      toCurrency,
      ...directInfo
    } = createPackageOrderDto;

    const { courseId, courseFeeId, ...courseInfo } = course;
    const { ...durationNumberOfWeeks } = duration;

    const orderEntity = this.orderRepo.create({
      ...directInfo,
      user: userInfo ? { id: userInfo.id } : undefined,
      package: packageContainer?.packageId
        ? { id: packageContainer?.packageId }
        : undefined,
      fromCurrency: { id: fromCurrency },
      toCurrency: { id: toCurrency },
      // ...duration,

      // START Course
      course: { id: courseId },
      courseFee: { id: courseFeeId },
      ...courseInfo,
      // End Course

      // START DURATION
      // packageDuration: { id: durationId },
      ...durationNumberOfWeeks,
      // END DURATION

      // Start Accommodation
      accommodation: accommodation
        ? { id: accommodation.accommodationId }
        : undefined,
      accommodationFeeAmount: accommodation
        ? accommodation.accommodationFeeAmount
        : undefined,
      // END Accommodation

      // START Airport
      airportFee: airport ? { id: airport.airportFeeId } : undefined,
      airportFeeAmount: airport ? airport.airportFeeAmount : undefined,
      // END Airport

      // Start Travel Insurance
      travelInsuranceFee: travelInsurance
        ? { id: travelInsurance.travelInsuranceFeeId }
        : undefined,
      travelInsuranceFeeAmount: travelInsurance
        ? travelInsurance.travelInsuranceFeeAmount
        : undefined,
      // END Travel Insurance

      sessionalFees: sessional?.sessionalFeeIds?.map((o) => ({ id: o })),
      sessionalFeeAmount: sessional ? sessional.sessionalFeeAmount : undefined,

      oneTimeFees: oneTime?.oneTimeFeeIds?.map((o) => ({ id: o })),
      oneTimeFeesTotalAmount: oneTime ? oneTime.oneTimeFeeAmount : undefined,
      isUser: userInfo ? true : false,
    });

    console.log(orderEntity);

    return await this.orderRepo.save(orderEntity);
  }

  async getOrder(id: string) {
    return await this.orderRepo.findOne({
      where: { id: id },
      relations: {
        course: true,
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
      },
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
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }
}
