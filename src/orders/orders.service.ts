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
      underAgeAccommodation,
      travelInsurance,
      airport,

      sessional,
      oneTime,
      discount,
      fromCurrency,
      toCurrency,
      rateId,
      ...directInfo
    } = createPackageOrderDto;

    const { courseId, courseFeeId, ...courseInfo } = course;
    const { ...durationNumberOfWeeks } = duration;

    //
    const { accommodationId, ...accommodationInfo } = accommodation ?? {};

    const { travelInsuranceFeeId, ...travelInsuranceInfo } =
      travelInsurance ?? {};

    const { airportFeeId, ...airportInfo } = airport ?? {};

    const { sessionalFeeIds, ...sessionalInfo } = sessional ?? {};

    const { oneTimeFeeIds, ...oneTimeInfo } = oneTime ?? {};

    const { discountId, ...discountInfo } = discount ?? {};

    const orderEntity = this.orderRepo.create({
      isUser: userInfo ? true : false,
      user: userInfo ? { id: userInfo.id } : undefined,
      package: packageContainer?.packageId
        ? { id: packageContainer?.packageId }
        : undefined,
      fromCurrency: { id: fromCurrency },
      toCurrency: { id: toCurrency },
      rate: { id: rateId },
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
      accommodation: accommodationId ? { id: accommodationId } : undefined,
      ...accommodationInfo,
      // END Accommodation

      // Start Under Age Accommodation
      underAgeAccommodation: underAgeAccommodation?.underAgeAccommodationId
        ? { id: underAgeAccommodation?.underAgeAccommodationId }
        : undefined,
      ...underAgeAccommodation,
      // END Under Age Accommodation

      // Start Travel Insurance
      travelInsurance: travelInsurance?.travelInsuranceId
        ? { id: travelInsurance?.travelInsuranceId }
        : undefined,
      travelInsuranceFee: travelInsurance?.travelInsuranceFeeId
        ? { id: travelInsurance?.travelInsuranceFeeId }
        : undefined,
      ...travelInsuranceInfo,
      // END Travel Insurance

      // START Airport
      airportFee: airport ? { id: airportFeeId } : undefined,
      ...airportInfo,
      // END Airport

      // Start Sessional
      sessionalFees: sessional
        ? sessionalFeeIds?.map((o) => ({ id: o }))
        : undefined,
      ...sessionalInfo,
      // END Sessional

      // START OneTime
      oneTimeFees: oneTime ? oneTimeFeeIds?.map((o) => ({ id: o })) : undefined,
      ...oneTimeInfo,
      // End OneTime

      // Start Discount
      discount: discount ? { id: discountId } : undefined,
      ...discountInfo,
      // End Discount

      ...directInfo,
    });

    console.log(orderEntity);

    return await this.orderRepo.save(orderEntity);
  }

  async getOrder(id: string) {
    return await this.orderRepo.findOne({
      where: { id: id },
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
