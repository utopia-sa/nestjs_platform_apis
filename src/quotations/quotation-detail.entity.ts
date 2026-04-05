import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { QuotationEntity } from './quotation.entity';
import { CourseEntity } from '../course/course.entity';
import { CourseFeeEntity } from '../course/course-fee.entity';
import { AccommodationEntity } from '../accommodation/accommodation.entity';
import { AccommodationUnderAgeFeeEntity } from '../accommodation/accommodation-under-age-fee.entity';
import { AirportTransferFeeEntity } from '../institute-branch-fee/airport-transfer/air-port-fee.entity';
import { TravelInsuranceEntity } from '../institute-branch-fee/travel-insurance/travel-insurance.entity';
import { TravelInsuranceFeeEntity } from '../institute-branch-fee/travel-insurance/travel-insurance-fee.entity';
import { SessionalFeeEntity } from '../institute-branch-fee/sessional/entity/sessional-fee.entity';
import { OneTimeFeeEntity } from '../institute-branch-fee/oneTime/entity/one-time-fee.entity';
import { MoneyDetail } from '../finance/money-detail.embedded';

export enum QuotationDetailType {
  COURSE = 'COURSE',
  ACCOMMODATION = 'ACCOMMODATION',
  UNDER_AGE_ACC = 'UNDER_AGE_ACC',
  AIRPORT = 'AIRPORT',
  TRAVEL_INSURANCE = 'TRAVEL_INSURANCE',
  SESSIONAL = 'SESSIONAL',
  ONE_TIME = 'ONE_TIME',
}

/**
 * An entity representing a specific line item (detail) of a quotation.
 * This provides a relational hierarchy (Quotation & Quotation Details).
 */
@Entity('quotation_details')
export class QuotationDetailEntity extends BaseEntity {
  @ManyToOne(() => QuotationEntity, (quotation) => quotation.details, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'quotationId' })
  quotation: QuotationEntity;

  @Column({ name: 'quotationId' })
  quotationId: string;

  @Column({ type: 'enum', enum: QuotationDetailType })
  type: QuotationDetailType;

  /**
   * The number of items or duration (e.g., number of weeks for a course).
   */
  @Column({ default: 1 })
  quantity: number;

  /**
   * Pricing details for this specific line item.
   */
  @Column(() => MoneyDetail, { prefix: 'price_' })
  price: MoneyDetail;

  // ── Specific Relationships for each type ──────────────────────────

  @ManyToOne(() => CourseEntity, { nullable: true })
  course?: CourseEntity;

  @ManyToOne(() => CourseFeeEntity, { nullable: true })
  courseFee?: CourseFeeEntity;

  @ManyToOne(() => AccommodationEntity, { nullable: true })
  accommodation?: AccommodationEntity;

  @ManyToOne(() => AccommodationUnderAgeFeeEntity, { nullable: true })
  underAgeAccommodation?: AccommodationUnderAgeFeeEntity;

  @ManyToOne(() => AirportTransferFeeEntity, { nullable: true })
  airportFee?: AirportTransferFeeEntity;

  @ManyToOne(() => TravelInsuranceEntity, { nullable: true })
  travelInsurance?: TravelInsuranceEntity;

  @ManyToOne(() => TravelInsuranceFeeEntity, { nullable: true })
  travelInsuranceFee?: TravelInsuranceFeeEntity;

  @ManyToOne(() => SessionalFeeEntity, { nullable: true })
  sessionalFee?: SessionalFeeEntity;

  @ManyToOne(() => OneTimeFeeEntity, { nullable: true })
  oneTimeFee?: OneTimeFeeEntity;
}
