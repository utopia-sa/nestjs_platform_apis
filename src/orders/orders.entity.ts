import { Column, Entity, ManyToOne, OneToOne, OneToMany, JoinColumn } from 'typeorm';
import { PackageEntity } from '../package/entities/package.entity';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from '../user/entities/user.entity';
import { CurrencyEntity } from '../finance/currency.entity';
import { DiscountBranchEntity } from '../institute-branch-fee/discount/discount-branch.entity';
import { CurrencyExchangeRateEntity } from '../finance/exchange-rate.entity';
import { QuotationEntity } from '../quotations/quotation.entity';
import { MoneyDetail, DiscountDetail, InstituteDiscountDetail } from '../finance/money-detail.embedded';

// ── Intermediate detail entities ────────────────────────────────────
import { OrderCourseDetailEntity } from './entities/order-course-detail.entity';
import { OrderAccommodationDetailEntity } from './entities/order-accommodation-detail.entity';
import { OrderUnderAgeAccDetailEntity } from './entities/order-under-age-acc-detail.entity';
import { OrderAirportDetailEntity } from './entities/order-airport-detail.entity';
import { OrderTravelInsDetailEntity } from './entities/order-travel-ins-detail.entity';
import { OrderSessionalDetailEntity } from './entities/order-sessional-detail.entity';
import { OrderOneTimeDetailEntity } from './entities/order-one-time-detail.entity';

@Entity('orders')
export class OrderEntity extends BaseEntity {
  @Column({ type: 'int', unique: true, generated: 'increment' })
  orderNumber: number;

  @Column()
  clientFullName: string;

  @Column({ nullable: true })
  clientEmail?: string;

  @Column()
  clientPhone: string;

  @ManyToOne(() => PackageEntity, { nullable: true })
  package?: PackageEntity;

  // ── Type-specific detail relationships ─────────────────────────────

  @OneToOne(() => OrderCourseDetailEntity, (d) => d.order, {
    cascade: true,
    nullable: true,
    eager: false,
  })
  courseDetail?: OrderCourseDetailEntity;

  @OneToOne(() => OrderAccommodationDetailEntity, (d) => d.order, {
    cascade: true,
    nullable: true,
    eager: false,
  })
  accommodationDetail?: OrderAccommodationDetailEntity;

  @OneToOne(() => OrderUnderAgeAccDetailEntity, (d) => d.order, {
    cascade: true,
    nullable: true,
    eager: false,
  })
  underAgeAccDetail?: OrderUnderAgeAccDetailEntity;

  @OneToOne(() => OrderAirportDetailEntity, (d) => d.order, {
    cascade: true,
    nullable: true,
    eager: false,
  })
  airportDetail?: OrderAirportDetailEntity;

  @OneToOne(() => OrderTravelInsDetailEntity, (d) => d.order, {
    cascade: true,
    nullable: true,
    eager: false,
  })
  travelInsDetail?: OrderTravelInsDetailEntity;

  @OneToMany(() => OrderSessionalDetailEntity, (d) => d.order, {
    cascade: true,
  })
  sessionalDetails: OrderSessionalDetailEntity[];

  @OneToMany(() => OrderOneTimeDetailEntity, (d) => d.order, {
    cascade: true,
  })
  oneTimeDetails: OrderOneTimeDetailEntity[];

  // ── Other fields ──────────────────────────────────────────────────

  @Column({ nullable: false })
  durationNumberOfWeeks: number;

  // START DISCOUNT
  @ManyToOne(() => DiscountBranchEntity, { nullable: true })
  discount?: DiscountBranchEntity;

  /**
   * Discount details provided by the institute.
   */
  @Column(() => InstituteDiscountDetail, { prefix: 'institute_discount_' })
  instituteDiscount: InstituteDiscountDetail;

  /**
   * Discount details provided by the agent.
   */
  @Column(() => DiscountDetail, { prefix: 'agent_discount_' })
  agentDiscount: DiscountDetail;
  // END DISCOUNT

  @Column({ default: false })
  isUser: boolean;

  @ManyToOne(() => UserEntity, { nullable: true })
  user: UserEntity;

  @Column({ nullable: false })
  age: number;

  @Column({ type: 'date', nullable: false })
  startingDate: Date;

  /**
   * The final total price for the entire order, grouped for clarity.
   */
  @Column(() => MoneyDetail, { prefix: 'final_total_price_' })
  finalTotal: MoneyDetail;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  fromCurrency: CurrencyEntity;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  toCurrency: CurrencyEntity;

  @ManyToOne(() => CurrencyExchangeRateEntity, { nullable: true })
  rate: CurrencyExchangeRateEntity;

  @OneToOne(() => QuotationEntity, (quotation) => quotation.order, { nullable: true })
  @JoinColumn()
  quotation?: QuotationEntity;
}
