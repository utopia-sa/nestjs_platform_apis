import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { QuotationEntity } from './quotation.entity';
import { OrderEntity } from '../orders/orders.entity';
import { CreateQuotationDto } from './dto/create-quotation.dto';
import { UpdateQuotationDto } from './dto/update-quotation.dto';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { QuotationsDetailsService } from './quotation-details.service';

// ── Intermediate detail entity types ────────────────────────────────
import { QuotationCourseDetailEntity } from './entities/quotation-course-detail.entity';
import { QuotationAccommodationDetailEntity } from './entities/quotation-accommodation-detail.entity';
import { QuotationUnderAgeAccDetailEntity } from './entities/quotation-under-age-acc-detail.entity';
import { QuotationAirportDetailEntity } from './entities/quotation-airport-detail.entity';
import { QuotationTravelInsDetailEntity } from './entities/quotation-travel-ins-detail.entity';
import { QuotationSessionalDetailEntity } from './entities/quotation-sessional-detail.entity';
import { QuotationOneTimeDetailEntity } from './entities/quotation-one-time-detail.entity';
import { generateReference } from 'src/utils/ref-number.util';
import { PaginationQueryDto, PaginationResponseDto } from 'src/common';
import { QuotationStatusEnum } from './quptation-status.enum';
import { QuotationStatusFilterAndPaginationDto } from './dto/query/quotation-status-filter-and-pagination.dto';

@Injectable()
export class QuotationsService {
  constructor(
    @InjectRepository(QuotationEntity)
    private readonly quotationRepo: Repository<QuotationEntity>,
    @InjectRepository(OrderEntity)
    private readonly orderRepo: Repository<OrderEntity>,

    private quotationsDetailsService: QuotationsDetailsService,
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
        courseDetail: true,
        accommodationDetail: true,
        underAgeAccDetail: true,
        airportDetail: true,
        travelInsDetail: true,
        sessionalDetails: true,
        oneTimeDetails: true,
        fromCurrency: true,
        toCurrency: true,
        order: true,
      },
    });
  }

  async findAllByUserId(
    user: JwtPayload,
    query: QuotationStatusFilterAndPaginationDto,
  ): Promise<PaginationResponseDto<QuotationEntity>> {
    const userId = user.id;

    const { limit = 10, offset = 0, status, searchString } = query;

    const [items, total] = await this.quotationRepo.findAndCount({
      where: searchString
        ? [
            {
              user: { id: userId },
              status: status,
              clientFullName: ILike(`%${searchString}%`),
            },
            {
              user: { id: userId },
              status: status,
              courseDetail: {
                course: {
                  instituteBranch: {
                    name: ILike(`%${searchString}%`),
                  },
                },
              },
            },
          ]
        : {
            user: { id: userId },
            status: status,
          },
      relations: {
        user: { profile: true, businessProfile: true },
        courseDetail: {
          course: {
            instituteBranch: { city: { country: true }, assets: true },
          },
        },
        accommodationDetail: {
          accommodation: {
            accommodationType: true,
            roomType: true,
            bathroomType: true,
            dietType: true,
            instituteBranch: true,
          },
        },
        underAgeAccDetail: true,
        airportDetail: { airportFee: { airport: true, type: true } },
        travelInsDetail: { travelInsurance: true, travelInsuranceFee: true },
        sessionalDetails: { sessionalFee: { type: true } },
        oneTimeDetails: { oneTimeFee: { type: true } },
        fromCurrency: true,
        toCurrency: true,
        order: true,
      },
      order: {
        createdDate: 'DESC',
        courseDetail: {
          course: {
            instituteBranch: {
              assets: {
                sortableKey: 'ASC',
              },
            },
          },
        },
      },
      take: limit,
      skip: (offset - 1) * limit,
    });

    // Keep only the first asset ordered by sortableKey
    items.forEach((item) => {
      const assets = item.courseDetail?.course?.instituteBranch?.assets;
      if (assets && assets.length > 0) {
        item.courseDetail!.course!.instituteBranch!.assets = [assets[0]];
      }
    });

    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async findOne(id: string): Promise<QuotationEntity> {
    const quotation = await this.quotationRepo.findOne({
      where: { id },
      relations: {
        user: true,
        courseDetail: {
          course: true,
          courseFee: true,
        },
        accommodationDetail: {
          accommodation: {
            accommodationType: true,
            roomType: true,
            dietType: true,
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
   * Converts a quotation to an order by mapping the type-specific detail structures.
   */
  async convertToOrder(id: string): Promise<OrderEntity> {
    const quotation = await this.findOne(id);

    if (quotation.order) {
      throw new HttpException(
        'Quotation already converted to order',
        HttpStatus.BAD_REQUEST,
      );
    }
    console.log(quotation.underAgeAccDetail);

    const newOrder = this.orderRepo.create({
      clientFullName: quotation.clientFullName,
      clientEmail: quotation.clientEmail,
      clientPhone: quotation.clientPhone,
      age: quotation.age,
      startingDate: quotation.startingDate,
      durationNumberOfWeeks: quotation.durationNumberOfWeeks,
      isUser: quotation.isUser,
      user: quotation.user,
      instituteDiscount: {
        percentage: quotation.instituteDiscount?.percentage ?? 0,
        foreignAmount: quotation.instituteDiscount?.foreignAmount ?? 0,
        sarAmount: quotation.instituteDiscount?.sarAmount ?? 0,
      },
      agentDiscount: {
        percentage: quotation.agentDiscount?.percentage ?? 0,
        foreignAmount: quotation.agentDiscount?.foreignAmount ?? 0,
        sarAmount: quotation.agentDiscount?.sarAmount ?? 0,
      },
      finalTotal: quotation.finalTotal,
      fromCurrency: quotation.fromCurrency,
      toCurrency: quotation.toCurrency,
      rate: quotation.rate,
      quotation: { id: quotation.id } as any,

      // ── Map type-specific details ───────────────────────────────
      courseDetail: quotation.courseDetail
        ? {
            course: quotation.courseDetail.course,
            courseFee: quotation.courseDetail.courseFee,
            quantity: quotation.courseDetail.quantity,
            price: quotation.courseDetail.price,
          }
        : undefined,

      accommodationDetail: quotation.accommodationDetail
        ? {
            accommodation: quotation.accommodationDetail.accommodation,
            quantity: quotation.accommodationDetail.quantity,
            price: quotation.accommodationDetail.price,
          }
        : undefined,

      underAgeAccDetail: quotation.underAgeAccDetail
        ? {
            underAgeAccommodation:
              quotation.underAgeAccDetail.underAgeAccommodation,
            quantity: quotation.underAgeAccDetail.quantity,
            price: quotation.underAgeAccDetail.price,
          }
        : undefined,

      airportDetail: quotation.airportDetail
        ? {
            airportFee: quotation.airportDetail.airportFee,
            quantity: quotation.airportDetail.quantity,
            price: quotation.airportDetail.price,
          }
        : undefined,

      travelInsDetail: quotation.travelInsDetail
        ? {
            travelInsurance: quotation.travelInsDetail.travelInsurance,
            travelInsuranceFee: quotation.travelInsDetail.travelInsuranceFee,
            quantity: quotation.travelInsDetail.quantity,
            price: quotation.travelInsDetail.price,
          }
        : undefined,

      sessionalDetails: quotation.sessionalDetails?.map((sd) => ({
        sessionalFee: sd.sessionalFee,
        quantity: sd.quantity,
        price: sd.price,
      })),

      oneTimeDetails: quotation.oneTimeDetails?.map((otd) => ({
        oneTimeFee: otd.oneTimeFee,
        quantity: otd.quantity,
        price: otd.price,
      })),
    });

    const savedOrder = await this.orderRepo.save(newOrder);

    // Link the order back to the quotation
    quotation.order = savedOrder;
    quotation.status = QuotationStatusEnum.Booked;
    await this.quotationRepo.save(quotation);

    return savedOrder;
  }

  async rejectQuotation(user: JwtPayload, quotationId: string) {
    const { id } = user;
    const quotation = await this.quotationRepo.findOne({
      where: { id: quotationId, user: { id } },
    });
    if (!quotation) {
      throw new HttpException('Quotation not found', HttpStatus.NOT_FOUND);
    }

    if (quotation.status != QuotationStatusEnum.Quotation) {
      throw new HttpException(
        'Quotation already confirmed or rejected',
        HttpStatus.BAD_REQUEST,
      );
    }

    quotation.status = QuotationStatusEnum.Cancelled;
    await this.quotationRepo.save(quotation);
    return quotation;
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

    const mapped: Partial<QuotationEntity> = {
      isUser: !!userInfo,
      user: userInfo ? ({ id: userInfo.id } as any) : undefined,
      fromCurrency: { id: fromCurrency } as any,
      toCurrency: { id: toCurrency } as any,
      rate: { id: rateId } as any,
      durationNumberOfWeeks,
      ...directInfo,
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
      referenceNumber: generateReference('UTQ'),
      passCode: Math.floor(1000 + Math.random() * 9000),
    };

    // ── Build type-specific details ─────────────────────────────────

    if (course) {
      mapped.courseDetail = this.quotationsDetailsService.createCourseDetail(
        course,
        durationNumberOfWeeks,
      );
    }

    if (accommodation) {
      mapped.accommodationDetail =
        this.quotationsDetailsService.createAccommodationDetail(
          accommodation,
          durationNumberOfWeeks,
        );
    }

    if (underAgeAccommodation) {
      mapped.underAgeAccDetail =
        this.quotationsDetailsService.createUnderAgeAccDetail(
          underAgeAccommodation,
        );
    }

    if (airport) {
      mapped.airportDetail =
        this.quotationsDetailsService.createAirportDetail(airport);
    }

    if (travelInsurance) {
      mapped.travelInsDetail =
        this.quotationsDetailsService.createTravelInsDetail(
          travelInsurance,
          durationNumberOfWeeks,
        );
    }

    if (sessionalArray?.length) {
      mapped.sessionalDetails =
        this.quotationsDetailsService.createSessionalDetails(sessionalArray);
    }

    if (oneTimeArray?.length) {
      mapped.oneTimeDetails =
        this.quotationsDetailsService.createOneTimeDetails(oneTimeArray);
    }

    return mapped;
  }
}
