import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { QuotationDetailEntity, QuotationDetailType } from "./quotation-detail.entity";
import { Repository } from "typeorm";
import { QuotationEntity } from "./quotation.entity";
import { OrderEntity } from "../orders/orders.entity";
import { CustomPackageCourseInfoDto } from "src/orders/dto/custom-package/cp-course-info.dto";
import { CustomPackageAccommodationInfoDto } from "src/orders/dto/custom-package/cp-accommodation-info.dto";
import { CustomPackageUnderAgeAccommodationInfoDto } from "src/orders/dto/custom-package/cp-underAge-info.dto";
import { CustomPackageAirportInfoDto } from "src/orders/dto/custom-package/cp-airport-fee-info.dto";
import { CustomPackageTravelInsuranceInfoDto } from "src/orders/dto/custom-package/cp-travel-insurance-info.dto";
import { CustomPackageOneTimeFeeInfoDto } from "src/orders/dto/custom-package/cp-one-time-fee-info.dto";
import { CustomPackageSessionalFeeInfoDto } from "src/orders/dto/custom-package/cp-sessional-fee-info.dto";

@Injectable()
export class QuotationsDetailsService {
  constructor(
    @InjectRepository(QuotationEntity)
    private readonly quotationRepo: Repository<QuotationEntity>,
    @InjectRepository(QuotationDetailEntity)
    private readonly quotationDetailRepo: Repository<QuotationDetailEntity>,
    @InjectRepository(OrderEntity)
    private readonly orderRepo: Repository<OrderEntity>,
  ) {}

    createCourseQuotationDetail(course: CustomPackageCourseInfoDto,durationNumberOfWeeks:number) {
        const {courseId,courseFeeId,price}=course;
        return this.quotationDetailRepo.create({
              type: QuotationDetailType.COURSE,
              course: { id: courseId },
              courseFee: { id: courseFeeId },
              quantity: durationNumberOfWeeks,
              price: price,
            });
  }

   createAccommodationQuotationDetail(accommodation: CustomPackageAccommodationInfoDto,durationNumberOfWeeks:number) {
    const {accommodationId,price}=accommodation;
    return this.quotationDetailRepo.create({
          type: QuotationDetailType.ACCOMMODATION,
          accommodation: { id: accommodationId } as any,
          quantity: durationNumberOfWeeks,
          price: price,
        });
  }

  createUnderAgeAccommodationQuotationDetail(underAgeAccommodation: CustomPackageUnderAgeAccommodationInfoDto) {
    const {underAgeAccommodationId,price}=underAgeAccommodation;
    return this.quotationDetailRepo.create({
          type: QuotationDetailType.UNDER_AGE_ACC,
          underAgeAccommodation: { id: underAgeAccommodationId } ,
          quantity: 1,
          price: price,
        });
  }

  createAirportQuotationDetail(airport: CustomPackageAirportInfoDto) {
    const {airportFeeId,price}=airport;
    return this.quotationDetailRepo.create({
          type: QuotationDetailType.AIRPORT,
          airportFee: { id: airportFeeId } ,
          quantity: 1,
          price: price,
        });
  }

  createTravelInsuranceQuotationDetail(travelInsurance: CustomPackageTravelInsuranceInfoDto,durationNumberOfWeeks:number) {
    const {travelInsuranceId,price}=travelInsurance;
    return this.quotationDetailRepo.create({
          type: QuotationDetailType.TRAVEL_INSURANCE,
          travelInsurance: { id: travelInsuranceId } ,
          quantity: durationNumberOfWeeks,
          price: price,
        });
  }

  createSessionalQuotationDetail(sessionalArray: CustomPackageSessionalFeeInfoDto[]) {
    return sessionalArray.map((sessional: CustomPackageSessionalFeeInfoDto) =>
        this.quotationDetailRepo.create({
        type: QuotationDetailType.SESSIONAL,
        sessionalFee: { id: sessional.sessionalFeeId },
        quantity: 1,
        price: sessional.price
            ? {
                ...sessional.price,
            }
            : undefined,
        }),
    );
    }

    createOneTimeQuotationDetail(oneTimeArray: CustomPackageOneTimeFeeInfoDto[]) {
    return oneTimeArray.map((oneTime: CustomPackageOneTimeFeeInfoDto) =>
        this.quotationDetailRepo.create({
        type: QuotationDetailType.ONE_TIME,
        oneTimeFee: { id: oneTime.oneTimeFeeId },
        quantity: 1,
        price: oneTime.price
            ? {
                ...oneTime.price,
            }
            : undefined,
        }),
    );
    }
  }
