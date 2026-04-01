import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QuotationEntity } from './quotation.entity';
import { OrderEntity } from '../orders/orders.entity';
import { CreateQuotationDto } from './dto/create-quotation.dto';
import { UpdateQuotationDto } from './dto/update-quotation.dto';
import { JwtPayload } from '../auth/payload/jwt.payload';

@Injectable()
export class QuotationsService {
  constructor(
    @InjectRepository(QuotationEntity)
    private readonly quotationRepo: Repository<QuotationEntity>,
    @InjectRepository(OrderEntity)
    private readonly orderRepo: Repository<OrderEntity>,
  ) {}

  async create(
    userInfo: JwtPayload,
    createQuotationDto: CreateQuotationDto,
  ): Promise<QuotationEntity> {
    // if (userInfo) {
    //   createQuotationDto.clientFullName = userInfo.name;
    //   createQuotationDto.clientEmail = userInfo.email;
    //   createQuotationDto.clientPhone = userInfo.phone;
    // } else {
    //   if (
    //     !createQuotationDto.clientFullName ||
    //     !createQuotationDto.clientPhone
    //   ) {
    //     throw new HttpException(
    //       'Invalid Client Information',
    //       HttpStatus.BAD_REQUEST,
    //     );
    //   }
    // }

    const quotationData = this.mapDtoToEntityProperties(
      userInfo,
      createQuotationDto,
    );

    const quotationEntity = this.quotationRepo.create(quotationData);
    return this.quotationRepo.save(quotationEntity);
  }

  async findAll(): Promise<QuotationEntity[]> {
    return this.quotationRepo.find({
      relations: [
        'user',
        'course',
        'package',
        'fromCurrency',
        'toCurrency',
        'order',
      ],
    });
  }

  async findOne(id: string): Promise<QuotationEntity> {
    const quotation = await this.quotationRepo.findOne({
      where: { id },
      relations: [
        'user',
        'course',
        'package',
        'fromCurrency',
        'toCurrency',
        'order',
      ],
    });
    if (!quotation) {
      throw new HttpException('Quotation not found', HttpStatus.NOT_FOUND);
    }
    return quotation;
  }

  async update(
    id: string,
    updateQuotationDto: UpdateQuotationDto,
  ): Promise<QuotationEntity> {
    const quotation = await this.findOne(id);
    // Simple update logic, ideally handles complex relations similarly to mapDtoToEntityProperties
    Object.assign(quotation, updateQuotationDto);
    return this.quotationRepo.save(quotation);
  }

  async remove(id: string): Promise<void> {
    const quotation = await this.findOne(id);
    await this.quotationRepo.remove(quotation);
  }

  async convertToOrder(id: string): Promise<OrderEntity> {
    const quotation = await this.quotationRepo.findOne({
      where: { id },
      relations: [
        'user',
        'package',
        'course',
        'courseFee',
        'accommodation',
        'underAgeAccommodation',
        'airportFee',
        'travelInsurance',
        'travelInsuranceFee',
        'sessionalFees',
        'oneTimeFees',
        'discount',
        'fromCurrency',
        'toCurrency',
        'rate',
      ],
    });

    if (!quotation) {
      throw new HttpException('Quotation not found', HttpStatus.NOT_FOUND);
    }

    if (quotation.order) {
      throw new HttpException(
        'Quotation already converted to order',
        HttpStatus.BAD_REQUEST,
      );
    }

    // Map quotation fields to a new order
    // We omit fields like id, quotationNumber, createdDate, etc.
    const {
      id: qId,
      quotationNumber: qNum,
      createdDate,
      updatedDate,
      deletedDate,
      order, // current order (should be null)
      ...orderData
    } = quotation;

    const newOrder = this.orderRepo.create({
      ...orderData,
      quotation: { id: quotation.id },
    } as any) as unknown as OrderEntity;

    const savedOrder = await this.orderRepo.save(newOrder);

    // Link the order back to the quotation
    quotation.order = savedOrder;
    await this.quotationRepo.save(quotation);

    return savedOrder;
  }

  private mapDtoToEntityProperties(
    userInfo: JwtPayload,
    dto: CreateQuotationDto,
  ): Partial<QuotationEntity> {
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
