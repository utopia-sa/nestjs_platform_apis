import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QuotationEntity } from './quotation.entity';
import { OrderEntity } from '../orders/orders.entity';
import { CreateQuotationDto } from './dto/create-quotation.dto';
import { UpdateQuotationDto } from './dto/update-quotation.dto';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { QuotationDetailEntity, QuotationDetailType } from './quotation-detail.entity';

@Injectable()
export class QuotationsService {
  constructor(
    @InjectRepository(QuotationEntity)
    private readonly quotationRepo: Repository<QuotationEntity>,
    @InjectRepository(QuotationDetailEntity)
    private readonly quotationDetailRepo: Repository<QuotationDetailEntity>,
    @InjectRepository(OrderEntity)
    private readonly orderRepo: Repository<OrderEntity>,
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
      // packageContainer,
      course,
      durationNumberOfWeeks,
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
      finalTotal,
      ...directInfo
    } = dto;

    const details: QuotationDetailEntity[] = [];

    // 1. Course
    if (course) {
      details.push(
        this.quotationDetailRepo.create({
          type: QuotationDetailType.COURSE,
          course: { id: course.courseId } as any,
          courseFee: { id: course.courseFeeId } as any,
          quantity: durationNumberOfWeeks,
          price: course.price,
        }),
      );
    }

    // 2. Accommodation
    if (accommodation) {
      details.push(
        this.quotationDetailRepo.create({
          type: QuotationDetailType.ACCOMMODATION,
          accommodation: { id: accommodation.accommodationId } as any,
          quantity: durationNumberOfWeeks,
          price: accommodation.price,
        }),
      );
    }

    // 3. UnderAge Accommodation
    if (underAgeAccommodation) {
      details.push(
        this.quotationDetailRepo.create({
          type: QuotationDetailType.UNDER_AGE_ACC,
          underAgeAccommodation: {
            id: underAgeAccommodation.underAgeAccommodationId,
          } as any,
          quantity: durationNumberOfWeeks,
          price: underAgeAccommodation.price,
        }),
      );
    }

    // 4. Airport Fee
    if (airport) {
      details.push(
        this.quotationDetailRepo.create({
          type: QuotationDetailType.AIRPORT,
          airportFee: { id: airport.airportFeeId } as any,
          quantity: 1,
          price: airport.price,
        }),
      );
    }

    // 5. Travel Insurance
    if (travelInsurance) {
      details.push(
        this.quotationDetailRepo.create({
          type: QuotationDetailType.TRAVEL_INSURANCE,
          travelInsurance: { id: travelInsurance.travelInsuranceId } as any,
          travelInsuranceFee: { id: travelInsurance.travelInsuranceFeeId } as any,
          quantity: durationNumberOfWeeks,
          price: travelInsurance.price,
        }),
      );
    }

    // 6. Sessional Fee
    if (sessional?.sessionalFeeIds?.length) {
      sessional.sessionalFeeIds.forEach((id: string) => {
        details.push(
          this.quotationDetailRepo.create({
            type: QuotationDetailType.SESSIONAL,
            sessionalFee: { id } as any,
            quantity: 1,
            price: sessional.price
              ? {
                  ...sessional.price,
                  // foreignAmount:
                  //   sessional.price.totalForeignAmount /
                  //   sessional.sessionalFeeIds!.length,
                  // sarAmount:
                  //   sessional.price.totalSarAmount /
                  //   sessional.sessionalFeeIds!.length,
                  // totalForeignAmount:
                  //   sessional.price.totalForeignAmount /
                  //   sessional.sessionalFeeIds!.length,
                  // totalSarAmount:
                  //   sessional.price.totalSarAmount /
                  //   sessional.sessionalFeeIds!.length,
                }
              : undefined,
          }),
        );
      });
    }

    // 7. One Time Fee
    if (oneTime?.oneTimeFeeIds?.length) {
      oneTime.oneTimeFeeIds.forEach((id: string) => {
        details.push(
          this.quotationDetailRepo.create({
            type: QuotationDetailType.ONE_TIME,
            oneTimeFee: { id } as any,
            quantity: 1,
            price: oneTime.price
              ? {
                  ...oneTime.price,
                  // foreignAmount:
                  //   oneTime.price.foreignAmount /
                  //   oneTime.oneTimeFeeIds!.length,
                  // sarAmount:
                  //   oneTime.price.sarAmount /
                  //   oneTime.oneTimeFeeIds!.length,
                  // totalForeignAmount:
                  //   oneTime.price.totalForeignAmount /
                  //   oneTime.oneTimeFeeIds!.length,
                  // totalSarAmount:
                  //   oneTime.price.totalSarAmount /
                  //   oneTime.oneTimeFeeIds!.length,
                }
              : undefined,
          }),
        );
      });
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
