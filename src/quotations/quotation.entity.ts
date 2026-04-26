import { Column, Entity, ManyToOne, OneToOne, OneToMany } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from '../user/entities/user.entity';
import { CurrencyEntity } from '../finance/currency.entity';
import { CurrencyExchangeRateEntity } from '../finance/exchange-rate.entity';
import { OrderEntity } from '../orders/orders.entity';
import {
  MoneyDetail,
  DiscountDetail,
  InstituteDiscountDetail,
} from '../finance/money-detail.embedded';

// ── Intermediate detail entities ────────────────────────────────────
import { QuotationCourseDetailEntity } from './entities/quotation-course-detail.entity';
import { QuotationAccommodationDetailEntity } from './entities/quotation-accommodation-detail.entity';
import { QuotationUnderAgeAccDetailEntity } from './entities/quotation-under-age-acc-detail.entity';
import { QuotationAirportDetailEntity } from './entities/quotation-airport-detail.entity';
import { QuotationTravelInsDetailEntity } from './entities/quotation-travel-ins-detail.entity';
import { QuotationSessionalDetailEntity } from './entities/quotation-sessional-detail.entity';
import { QuotationOneTimeDetailEntity } from './entities/quotation-one-time-detail.entity';
import { QuotationStatusEnum } from './quptation-status.enum';

@Entity('quotations')
export class QuotationEntity extends BaseEntity {
  @Column({ type: 'int', unique: true, generated: 'increment' })
  quotationNumber: number;

  @Column()
  clientFullName: string;

  @Column({ nullable: true })
  clientEmail?: string;

  @Column()
  clientPhone: string;

  @Column({ nullable: false })
  age: number;

  @Column({ type: 'date', nullable: false })
  startingDate: Date;

  @Column({ nullable: false })
  durationNumberOfWeeks: number;

  @Column({ default: false })
  isUser: boolean;

  @Column({ nullable: false })
  referenceNumber: string;

  @Column({
    type: 'enum',
    enum: QuotationStatusEnum,
    default: QuotationStatusEnum.Quotation,
  })
  status: QuotationStatusEnum;

  @Column({ nullable: false })
  passCode: number;

  @ManyToOne(() => UserEntity, { nullable: true })
  user: UserEntity;

  // ── Type-specific detail relationships ─────────────────────────────

  @OneToOne(() => QuotationCourseDetailEntity, (d) => d.quotation, {
    cascade: true,
    nullable: true,
    eager: false,
  })
  courseDetail?: QuotationCourseDetailEntity;

  @OneToOne(() => QuotationAccommodationDetailEntity, (d) => d.quotation, {
    cascade: true,
    nullable: true,
    eager: false,
  })
  accommodationDetail?: QuotationAccommodationDetailEntity;

  @OneToOne(() => QuotationUnderAgeAccDetailEntity, (d) => d.quotation, {
    cascade: true,
    nullable: true,
    eager: false,
  })
  underAgeAccDetail?: QuotationUnderAgeAccDetailEntity;

  @OneToOne(() => QuotationAirportDetailEntity, (d) => d.quotation, {
    cascade: true,
    nullable: true,
    eager: false,
  })
  airportDetail?: QuotationAirportDetailEntity;

  @OneToOne(() => QuotationTravelInsDetailEntity, (d) => d.quotation, {
    cascade: true,
    nullable: true,
    eager: false,
  })
  travelInsDetail?: QuotationTravelInsDetailEntity;

  @OneToMany(() => QuotationSessionalDetailEntity, (d) => d.quotation, {
    cascade: true,
    nullable: true,
  })
  sessionalDetails: QuotationSessionalDetailEntity[];

  @OneToMany(() => QuotationOneTimeDetailEntity, (d) => d.quotation, {
    cascade: true,
    nullable: true,
  })
  oneTimeDetails: QuotationOneTimeDetailEntity[];

  // ── Pricing & Totals ──────────────────────────────────────────────

  @Column(() => InstituteDiscountDetail, { prefix: 'institute_discount_' })
  instituteDiscount: InstituteDiscountDetail;

  @Column(() => DiscountDetail, { prefix: 'agent_discount_' })
  agentDiscount: DiscountDetail;

  /**
   * Final total price after all line items and discounts.
   */
  @Column(() => MoneyDetail, { prefix: 'final_total_price_' })
  finalTotal: MoneyDetail;

  // ── Currencies ───────────────────────────────────────────────────

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  fromCurrency: CurrencyEntity;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  toCurrency: CurrencyEntity;

  @ManyToOne(() => CurrencyExchangeRateEntity, { nullable: true })
  rate: CurrencyExchangeRateEntity;

  @OneToOne(() => OrderEntity, (order) => order.quotation, { nullable: true })
  order?: OrderEntity;
}
