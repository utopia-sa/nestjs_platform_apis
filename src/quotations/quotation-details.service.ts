import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QuotationEntity } from './quotation.entity';

// ── Intermediate detail entities ────────────────────────────────────
import { QuotationCourseDetailEntity } from './entities/quotation-course-detail.entity';
import { QuotationAccommodationDetailEntity } from './entities/quotation-accommodation-detail.entity';
import { QuotationUnderAgeAccDetailEntity } from './entities/quotation-under-age-acc-detail.entity';
import { QuotationAirportDetailEntity } from './entities/quotation-airport-detail.entity';
import { QuotationTravelInsDetailEntity } from './entities/quotation-travel-ins-detail.entity';
import { QuotationSessionalDetailEntity } from './entities/quotation-sessional-detail.entity';
import { QuotationOneTimeDetailEntity } from './entities/quotation-one-time-detail.entity';

// ── DTOs ────────────────────────────────────────────────────────────
import { CustomPackageCourseInfoDto } from 'src/orders/dto/custom-package/cp-course-info.dto';
import { CustomPackageAccommodationInfoDto } from 'src/orders/dto/custom-package/cp-accommodation-info.dto';
import { CustomPackageUnderAgeAccommodationInfoDto } from 'src/orders/dto/custom-package/cp-underAge-info.dto';
import { CustomPackageAirportInfoDto } from 'src/orders/dto/custom-package/cp-airport-fee-info.dto';
import { CustomPackageTravelInsuranceInfoDto } from 'src/orders/dto/custom-package/cp-travel-insurance-info.dto';
import { CustomPackageOneTimeFeeInfoDto } from 'src/orders/dto/custom-package/cp-one-time-fee-info.dto';
import { CustomPackageSessionalFeeInfoDto } from 'src/orders/dto/custom-package/cp-sessional-fee-info.dto';

@Injectable()
export class QuotationsDetailsService {
  constructor(
    @InjectRepository(QuotationCourseDetailEntity)
    private readonly courseDetailRepo: Repository<QuotationCourseDetailEntity>,
    @InjectRepository(QuotationAccommodationDetailEntity)
    private readonly accommodationDetailRepo: Repository<QuotationAccommodationDetailEntity>,
    @InjectRepository(QuotationUnderAgeAccDetailEntity)
    private readonly underAgeAccDetailRepo: Repository<QuotationUnderAgeAccDetailEntity>,
    @InjectRepository(QuotationAirportDetailEntity)
    private readonly airportDetailRepo: Repository<QuotationAirportDetailEntity>,
    @InjectRepository(QuotationTravelInsDetailEntity)
    private readonly travelInsDetailRepo: Repository<QuotationTravelInsDetailEntity>,
    @InjectRepository(QuotationSessionalDetailEntity)
    private readonly sessionalDetailRepo: Repository<QuotationSessionalDetailEntity>,
    @InjectRepository(QuotationOneTimeDetailEntity)
    private readonly oneTimeDetailRepo: Repository<QuotationOneTimeDetailEntity>,
  ) {}

  createCourseDetail(
    course: CustomPackageCourseInfoDto,
    durationNumberOfWeeks: number,
  ): QuotationCourseDetailEntity {
    const { courseId, courseFeeId, price } = course;
    return this.courseDetailRepo.create({
      course: { id: courseId },
      courseFee: { id: courseFeeId },
      quantity: durationNumberOfWeeks,
      price,
    });
  }

  createAccommodationDetail(
    accommodation: CustomPackageAccommodationInfoDto,
    durationNumberOfWeeks: number,
  ): QuotationAccommodationDetailEntity {
    const { accommodationId, price } = accommodation;
    return this.accommodationDetailRepo.create({
      accommodation: { id: accommodationId } as any,
      quantity: durationNumberOfWeeks,
      price,
    });
  }

  createUnderAgeAccDetail(
    underAgeAccommodation: CustomPackageUnderAgeAccommodationInfoDto,
  ): QuotationUnderAgeAccDetailEntity {
    const { underAgeAccommodationId, price } = underAgeAccommodation;
    return this.underAgeAccDetailRepo.create({
      underAgeAccommodation: { id: underAgeAccommodationId },
      quantity: 1,
      price,
    });
  }

  createAirportDetail(
    airport: CustomPackageAirportInfoDto,
  ): QuotationAirportDetailEntity {
    const { airportFeeId, price } = airport;
    return this.airportDetailRepo.create({
      airportFee: { id: airportFeeId },
      quantity: 1,
      price,
    });
  }

  createTravelInsDetail(
    travelInsurance: CustomPackageTravelInsuranceInfoDto,
    durationNumberOfWeeks: number,
  ): QuotationTravelInsDetailEntity {
    const { travelInsuranceId, price } = travelInsurance;
    return this.travelInsDetailRepo.create({
      travelInsurance: { id: travelInsuranceId },
      quantity: durationNumberOfWeeks,
      price,
    });
  }

  createSessionalDetails(
    sessionalArray: CustomPackageSessionalFeeInfoDto[],
  ): QuotationSessionalDetailEntity[] {
    return sessionalArray.map((sessional) =>
      this.sessionalDetailRepo.create({
        sessionalFee: { id: sessional.sessionalFeeId },
        quantity: 1,
        price: sessional.price ? { ...sessional.price } : undefined,
      }),
    );
  }

  createOneTimeDetails(
    oneTimeArray: CustomPackageOneTimeFeeInfoDto[],
  ): QuotationOneTimeDetailEntity[] {
    return oneTimeArray.map((oneTime) =>
      this.oneTimeDetailRepo.create({
        oneTimeFee: { id: oneTime.oneTimeFeeId },
        quantity: 1,
        price: oneTime.price ? { ...oneTime.price } : undefined,
      }),
    );
  }
}
