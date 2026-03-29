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
      ...duration,
    };

    this.mapCourse(mapped, course);
    this.mapAccommodation(mapped, accommodation);
    this.mapUnderAgeAccommodation(mapped, underAgeAccommodation);
    this.mapTravelInsurance(mapped, travelInsurance);
    this.mapAirport(mapped, airport);
    this.mapSessionalFees(mapped, sessional);
    this.mapOneTimeFees(mapped, oneTime);
    this.mapDiscount(mapped, discount);

    return mapped;
  }

  private mapCourse(target: any, course: any) {
    if (course) {
      const { courseId, courseFeeId, ...courseInfo } = course;
      target.course = { id: courseId };
      target.courseFee = { id: courseFeeId };
      Object.assign(target, courseInfo);
    }
  }

  private mapAccommodation(target: any, accommodation: any) {
    if (accommodation) {
      const { accommodationId, ...accommodationInfo } = accommodation;
      target.accommodation = accommodationId
        ? { id: accommodationId }
        : undefined;
      Object.assign(target, accommodationInfo);
    }
  }

  private mapUnderAgeAccommodation(target: any, underAgeAccommodation: any) {
    if (underAgeAccommodation) {
      target.underAgeAccommodation =
        underAgeAccommodation.underAgeAccommodationId
          ? { id: underAgeAccommodation.underAgeAccommodationId }
          : undefined;
      Object.assign(target, underAgeAccommodation);
    }
  }

  private mapTravelInsurance(target: any, travelInsurance: any) {
    if (travelInsurance) {
      const { travelInsuranceFeeId, ...travelInsuranceInfo } = travelInsurance;
      target.travelInsurance = travelInsurance.travelInsuranceId
        ? { id: travelInsurance.travelInsuranceId }
        : undefined;
      target.travelInsuranceFee = travelInsuranceFeeId
        ? { id: travelInsuranceFeeId }
        : undefined;
      Object.assign(target, travelInsuranceInfo);
    }
  }

  private mapAirport(target: any, airport: any) {
    if (airport) {
      const { airportFeeId, ...airportInfo } = airport;
      target.airportFee = airportFeeId ? { id: airportFeeId } : undefined;
      Object.assign(target, airportInfo);
    }
  }

  private mapSessionalFees(target: any, sessional: any) {
    if (sessional) {
      const { sessionalFeeIds, ...sessionalInfo } = sessional;
      target.sessionalFees = sessionalFeeIds?.map((id: string) => ({ id }));
      Object.assign(target, sessionalInfo);
    }
  }

  private mapOneTimeFees(target: any, oneTime: any) {
    if (oneTime) {
      const { oneTimeFeeIds, ...oneTimeInfo } = oneTime;
      target.oneTimeFees = oneTimeFeeIds?.map((id: string) => ({ id }));
      Object.assign(target, oneTimeInfo);
    }
  }

  private mapDiscount(target: any, discount: any) {
    if (discount) {
      const { discountId, ...discountInfo } = discount;
      target.discount = discountId ? { id: discountId } : undefined;
      Object.assign(target, discountInfo);
    }
  }
}
