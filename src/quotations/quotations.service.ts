import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QuotationEntity } from './quotation.entity';
import { OrderEntity } from '../orders/orders.entity';
import { CreateQuotationDto } from './dto/create-quotation.dto';
import { UpdateQuotationDto } from './dto/update-quotation.dto';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { QuotationDetailEntity, QuotationDetailType } from './quotation-detail.entity';
import { QuotationsDetailsService } from './quotation-details.service';

@Injectable()
export class QuotationsService {
  constructor(
    @InjectRepository(QuotationEntity)
    private readonly quotationRepo: Repository<QuotationEntity>,
    @InjectRepository(QuotationDetailEntity)
    private readonly quotationDetailRepo: Repository<QuotationDetailEntity>,
    @InjectRepository(OrderEntity)
    private readonly orderRepo: Repository<OrderEntity>,

    private quotationsDetailsService:QuotationsDetailsService
  ) {}

  async create(
    userInfo: JwtPayload,
    createQuotationDto: CreateQuotationDto,
  ): Promise<QuotationEntity> {
    const quotationData = this.mapDtoToEntityProperties(
      userInfo,
      createQuotationDto,
    );

    const quotationEntity = this.quotationRepo.create(quotationData);
    return this.quotationRepo.save(quotationEntity);
  }

  async findAll(): Promise<QuotationEntity[]> {
    return this.quotationRepo.find({
      relations: {
        user: true,
        // package: true,
        details: true,
        fromCurrency: true,
        toCurrency: true,
        order: true,
      },
    });
  }

  async findOne(id: string): Promise<QuotationEntity> {
    const quotation = await this.quotationRepo.findOne({
      where: { id },
      relations: {
        user: true,
        // package: true,
        details: {
          course: true,
          courseFee: true,
          accommodation: true,
          underAgeAccommodation: true,
          airportFee: true,
          travelInsurance: true,
          travelInsuranceFee: true,
          sessionalFee: true,
          oneTimeFee: true,
        },
        fromCurrency: true,
        toCurrency: true,
        rate: true,
      },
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
    Object.assign(quotation, updateQuotationDto);
    return this.quotationRepo.save(quotation);
  }

  async remove(id: string): Promise<void> {
    const quotation = await this.findOne(id);
    await this.quotationRepo.remove(quotation);
  }

  /**
   * Converts a quotation to an order by mapping the hierarchical detail structures.
   */
  async convertToOrder(id: string): Promise<OrderEntity> {
    const quotation = await this.findOne(id);

    if (quotation.order) {
      throw new HttpException(
        'Quotation already converted to order',
        HttpStatus.BAD_REQUEST,
      );
    }

    // Map quotation fields to a new order
    const {
      id: qId,
      quotationNumber: qNum,
      createdDate,
      updatedDate,
      deletedDate,
      order,
      details: qDetails,
      ...orderData
    } = quotation;

    const newOrder = this.orderRepo.create({
      clientFullName: orderData.clientFullName,
      clientEmail: orderData.clientEmail,
      clientPhone: orderData.clientPhone,
      age: orderData.age,
      startingDate: orderData.startingDate,
      durationNumberOfWeeks: orderData.durationNumberOfWeeks,
      // package: orderData.package,
      isUser: orderData.isUser,
      user: orderData.user,
      instituteDiscount: {
        percentage: orderData.instituteDiscount?.percentage ?? 0,
        foreignAmount: orderData.instituteDiscount?.foreignAmount ?? 0,
        sarAmount: orderData.instituteDiscount?.sarAmount ?? 0,
      },
      agentDiscount: {
        percentage: orderData.agentDiscount?.percentage ?? 0,
        foreignAmount: orderData.agentDiscount?.foreignAmount ?? 0,
        sarAmount: orderData.agentDiscount?.sarAmount ?? 0,
      },
      finalTotal: orderData.finalTotal,
      fromCurrency: orderData.fromCurrency,
      toCurrency: orderData.toCurrency,
      rate: orderData.rate,
      quotation: { id: quotation.id } as any,
      details: qDetails.map((qDetail) => ({
        type: qDetail.type as any, // Cast to any to avoid OrderDetailType vs QuotationDetailType conflict if any
        quantity: qDetail.quantity,
        price: qDetail.price,
        course: qDetail.course,
        courseFee: qDetail.courseFee,
        accommodation: qDetail.accommodation,
        underAgeAccommodation: qDetail.underAgeAccommodation,
        airportFee: qDetail.airportFee,
        travelInsurance: qDetail.travelInsurance,
        travelInsuranceFee: qDetail.travelInsuranceFee,
        sessionalFee: qDetail.sessionalFee,
        oneTimeFee: qDetail.oneTimeFee,
      })),
    });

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
      finalTotal,
      ...directInfo
    } = dto;

    const details: QuotationDetailEntity[] = [];

    // 1. Course
    if (course) {
      details.push(
        this.quotationsDetailsService.createCourseQuotationDetail(course,durationNumberOfWeeks),
      );
    }

    // 2. Accommodation
    if (accommodation) {
      details.push(
        this.quotationsDetailsService.createAccommodationQuotationDetail(accommodation,durationNumberOfWeeks),
      );
    }

    // 3. UnderAge Accommodation
    if (underAgeAccommodation) {
      details.push(
        this.quotationsDetailsService.createUnderAgeAccommodationQuotationDetail(underAgeAccommodation),
      );
    }

    // 4. Airport Fee
    if (airport) {
      details.push(
        this.quotationsDetailsService.createAirportQuotationDetail(airport),
      );
    }

    // 5. Travel Insurance
    if (travelInsurance) {
      details.push(
        this.quotationsDetailsService.createTravelInsuranceQuotationDetail(travelInsurance,durationNumberOfWeeks),
      );
    }

    // 6. Sessional Fee
    if (sessionalArray?.length) {
      details.push(
        ...this.quotationsDetailsService.createSessionalQuotationDetail(sessionalArray)
      )
    }

    // 7. One Time Fee
    if (oneTimeArray) {
      details.push(
        ...this.quotationsDetailsService.createOneTimeQuotationDetail(oneTimeArray),
      );
    }

    const mapped: Partial<QuotationEntity> = {
      isUser: !!userInfo,
      user: userInfo ? ({ id: userInfo.id } as any) : undefined,
      // package: packageContainer?.packageId
      //   ? ({ id: packageContainer.packageId } as any)
      //   : undefined,
      fromCurrency: { id: fromCurrency } as any,
      toCurrency: { id: toCurrency } as any,
      rate: { id: rateId } as any,
      durationNumberOfWeeks,
      ...directInfo,
      details,
      finalTotal,
      instituteDiscount: {
        percentage: discount?.institute?.percentage ?? 0,
        foreignAmount: discount?.institute?.foreignAmount ?? 0,
        sarAmount: discount?.institute?.sarAmount ?? 0,
      },
      agentDiscount: {
        percentage: discount?.agent?.percentage ?? 0,
        foreignAmount: discount?.agent?.foreignAmount ?? 0,
        sarAmount: discount?.agent?.sarAmount ?? 0,
      },
    };

    return mapped;
  }
}
