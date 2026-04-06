import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderEntity } from '../orders.entity';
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
    };

    // ── Type-specific details ─────────────────────────────────
    this.mapCourse(mapped, course, durationNumberOfWeeks);
    this.mapAccommodation(mapped, accommodation, durationNumberOfWeeks);
    this.mapUnderAgeAccommodation(mapped, underAgeAccommodation, durationNumberOfWeeks);
    this.mapTravelInsurance(mapped, travelInsurance, durationNumberOfWeeks);
    this.mapAirport(mapped, airport);
    this.mapSessionalFees(mapped, sessionalArray);
    this.mapOneTimeFees(mapped, oneTimeArray);
    this.mapDiscount(mapped, discount);

    return mapped;
  }

  private mapCourse(target: any, course: any, durationNumberOfWeeks: number) {
    if (course) {
      const { courseId, courseFeeId, price } = course;
      target.courseDetail = {
        course: { id: courseId },
        courseFee: { id: courseFeeId },
        quantity: durationNumberOfWeeks || 1,
        price: price || {
          foreignAmount: 0,
          sarAmount: 0,
          totalForeignAmount: 0,
          totalSarAmount: 0,
        },
      };
    }
  }

  private mapAccommodation(target: any, accommodation: any, durationNumberOfWeeks: number) {
    if (accommodation) {
      const { accommodationId, price } = accommodation;
      target.accommodationDetail = {
        accommodation: { id: accommodationId },
        quantity: durationNumberOfWeeks || 1,
        price: price || {
          foreignAmount: 0,
          sarAmount: 0,
          totalForeignAmount: 0,
          totalSarAmount: 0,
        },
      };
    }
  }

  private mapUnderAgeAccommodation(target: any, underAgeAccommodation: any, durationNumberOfWeeks: number) {
    if (underAgeAccommodation) {
      const { underAgeAccommodationId, price } = underAgeAccommodation;
      target.underAgeAccDetail = {
        underAgeAccommodation: { id: underAgeAccommodationId },
        quantity: durationNumberOfWeeks || 1,
        price: price || {
          foreignAmount: 0,
          sarAmount: 0,
          totalForeignAmount: 0,
          totalSarAmount: 0,
        },
      };
    }
  }

  private mapTravelInsurance(target: any, travelInsurance: any, durationNumberOfWeeks: number) {
    if (travelInsurance) {
      const { travelInsuranceId, travelInsuranceFeeId, price } = travelInsurance;
      target.travelInsDetail = {
        travelInsurance: { id: travelInsuranceId },
        travelInsuranceFee: { id: travelInsuranceFeeId },
        quantity: durationNumberOfWeeks || 1,
        price: price || {
          foreignAmount: 0,
          sarAmount: 0,
          totalForeignAmount: 0,
          totalSarAmount: 0,
        },
      };
    }
  }

  private mapAirport(target: any, airport: any) {
    if (airport) {
      const { airportFeeId, price } = airport;
      target.airportDetail = {
        airportFee: { id: airportFeeId },
        quantity: 1,
        price: price || {
          foreignAmount: 0,
          sarAmount: 0,
          totalForeignAmount: 0,
          totalSarAmount: 0,
        },
      };
    }
  }

  private mapSessionalFees(target: any, sessional: any) {
    if (sessional) {
      const { sessionalFeeIds, price } = sessional;
      if (sessionalFeeIds) {
        target.sessionalDetails = sessionalFeeIds.map((id: string) => ({
          sessionalFee: { id },
          quantity: 1,
          price: price || {
            foreignAmount: 0,
            sarAmount: 0,
            totalForeignAmount: 0,
            totalSarAmount: 0,
          },
        }));
      }
    }
  }

  private mapOneTimeFees(target: any, oneTime: any) {
    if (oneTime) {
      const { oneTimeFeeIds, price } = oneTime;
      if (oneTimeFeeIds) {
        target.oneTimeDetails = oneTimeFeeIds.map((id: string) => ({
          oneTimeFee: { id },
          quantity: 1,
          price: price || {
            foreignAmount: 0,
            sarAmount: 0,
            totalForeignAmount: 0,
            totalSarAmount: 0,
          },
        }));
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
