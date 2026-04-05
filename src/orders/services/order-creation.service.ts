import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderEntity } from '../orders.entity';
import { OrderDetailEntity, OrderDetailType } from '../order-detail.entity';
import { JwtPayload } from '../../auth/payload/jwt.payload';
import { CreatePackageOrderDto } from '../dto/create-package-order.dto';

/**
 * Handles complex order creation logic.
 */
@Injectable()
export class OrderCreationService {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly orderRepo: Repository<OrderEntity>,
  ) {}

  async createPackageOrder(
    userInfo: JwtPayload,
    createPackageOrderDto: CreatePackageOrderDto,
  ): Promise<OrderEntity> {
    if (userInfo) {
      createPackageOrderDto.clientFullName = userInfo.name;
      createPackageOrderDto.clientEmail = userInfo.email ?? undefined;
      createPackageOrderDto.clientPhone = userInfo.phone ?? undefined;
    } else {
      if (
        !createPackageOrderDto.clientFullName ||
        !createPackageOrderDto.clientPhone
      ) {
        throw new HttpException(
          'Invalid Client Information',
          HttpStatus.BAD_REQUEST,
        );
      }
    }

    const orderData = this.mapDtoToEntityProperties(
      userInfo,
      createPackageOrderDto,
    );

    const orderEntity = this.orderRepo.create(orderData);
    return this.orderRepo.save(orderEntity);
  }

  // ── Private mapping helpers ─────────────────────────────────

  private mapDtoToEntityProperties(
    userInfo: JwtPayload,
    dto: CreatePackageOrderDto,
  ): Partial<OrderEntity> {
    const {
      packageContainer,
      course,
      durationNumberOfWeeks,
      accommodation,
      underAgeAccommodation,
      travelInsurance,
      airport,
      sessionalArray,
      oneTimeArray,
      discount,
      fromCurrency,
      toCurrency,
      rateId,
      ...directInfo
    } = dto;

    const mapped: any = {
      isUser: !!userInfo,
      user: userInfo ? { id: userInfo.id } : undefined,
      package: packageContainer?.packageId
        ? { id: packageContainer.packageId }
        : undefined,
      fromCurrency: { id: fromCurrency },
      toCurrency: { id: toCurrency },
      rate: { id: rateId },
      ...directInfo,
      durationNumberOfWeeks,
      finalTotal: dto.finalTotal || {
        foreignAmount: 0,
        sarAmount: 0,
        totalForeignAmount: 0,
        totalSarAmount: 0,
      },
      details: [],
    };

    this.mapCourse(mapped, course);
    this.mapAccommodation(mapped, accommodation);
    this.mapUnderAgeAccommodation(mapped, underAgeAccommodation);
    this.mapTravelInsurance(mapped, travelInsurance);
    this.mapAirport(mapped, airport);
    this.mapSessionalFees(mapped, sessionalArray);
    this.mapOneTimeFees(mapped, oneTimeArray);
    this.mapDiscount(mapped, discount);

    return mapped;
  }

  private mapCourse(target: any, course: any) {
    if (course) {
      const { courseId, courseFeeId, price } = course;
      target.details.push({
        type: OrderDetailType.COURSE,
        course: { id: courseId },
        courseFee: { id: courseFeeId },
        quantity: target.durationNumberOfWeeks || 1,
        price: price || {
          foreignAmount: 0,
          sarAmount: 0,
          totalForeignAmount: 0,
          totalSarAmount: 0,
        },
      });
    }
  }

  private mapAccommodation(target: any, accommodation: any) {
    if (accommodation) {
      const { accommodationId, price } = accommodation;
      target.details.push({
        type: OrderDetailType.ACCOMMODATION,
        accommodation: { id: accommodationId },
        quantity: target.durationNumberOfWeeks || 1, // Assuming same duration
        price: price || {
          foreignAmount: 0,
          sarAmount: 0,
          totalForeignAmount: 0,
          totalSarAmount: 0,
        },
      });
    }
  }

  private mapUnderAgeAccommodation(target: any, underAgeAccommodation: any) {
    if (underAgeAccommodation) {
      const { underAgeAccommodationId, price } = underAgeAccommodation;
      target.details.push({
        type: OrderDetailType.UNDER_AGE_ACC,
        underAgeAccommodation: { id: underAgeAccommodationId },
        quantity: target.durationNumberOfWeeks || 1,
        price: price || {
          foreignAmount: 0,
          sarAmount: 0,
          totalForeignAmount: 0,
          totalSarAmount: 0,
        },
      });
    }
  }

  private mapTravelInsurance(target: any, travelInsurance: any) {
    if (travelInsurance) {
      const { travelInsuranceId, travelInsuranceFeeId, price } = travelInsurance;
      target.details.push({
        type: OrderDetailType.TRAVEL_INSURANCE,
        travelInsurance: { id: travelInsuranceId },
        travelInsuranceFee: { id: travelInsuranceFeeId },
        quantity: target.durationNumberOfWeeks || 1,
        price: price || {
          foreignAmount: 0,
          sarAmount: 0,
          totalForeignAmount: 0,
          totalSarAmount: 0,
        },
      });
    }
  }

  private mapAirport(target: any, airport: any) {
    if (airport) {
      const { airportFeeId, price } = airport;
      target.details.push({
        type: OrderDetailType.AIRPORT,
        airportFee: { id: airportFeeId },
        quantity: 1,
        price: price || {
          foreignAmount: 0,
          sarAmount: 0,
          totalForeignAmount: 0,
          totalSarAmount: 0,
        },
      });
    }
  }

  private mapSessionalFees(target: any, sessional: any) {
    if (sessional) {
      const { sessionalFeeIds, price } = sessional;
      if (sessionalFeeIds) {
        sessionalFeeIds.forEach((id: string) => {
          target.details.push({
            type: OrderDetailType.SESSIONAL,
            sessionalFee: { id },
            price: price || {
              foreignAmount: 0,
              sarAmount: 0,
              totalForeignAmount: 0,
              totalSarAmount: 0,
            },
          });
        });
      }
    }
  }

  private mapOneTimeFees(target: any, oneTime: any) {
    if (oneTime) {
      const { oneTimeFeeIds, price } = oneTime;
      if (oneTimeFeeIds) {
        oneTimeFeeIds.forEach((id: string) => {
          target.details.push({
            type: OrderDetailType.ONE_TIME,
            oneTimeFee: { id },
            price: price || {
              foreignAmount: 0,
              sarAmount: 0,
              totalForeignAmount: 0,
              totalSarAmount: 0,
            },
          });
        });
      }
    }
  }

  private mapDiscount(target: any, discount: any) {
    if (discount) {
      const { discountId, institute, agent } = discount;
      target.discount = discountId ? { id: discountId } : undefined;
      target.instituteDiscount = {
        discountId,
        percentage: institute?.percentage || 0,
        foreignAmount: institute?.foreignAmount || 0,
        sarAmount: institute?.sarAmount || 0,
      };
      target.agentDiscount = {
        percentage: agent?.percentage || 0,
        foreignAmount: agent?.foreignAmount || 0,
        sarAmount: agent?.sarAmount || 0,
      };
    }
  }
}
