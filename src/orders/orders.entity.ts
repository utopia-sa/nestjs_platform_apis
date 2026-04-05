import { Column, Entity, JoinTable, ManyToMany, ManyToOne, OneToOne, JoinColumn, OneToMany } from 'typeorm';
import { PackageEntity } from '../package/entities/package.entity';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from '../user/entities/user.entity';
import { CourseEntity } from '../course/course.entity';
import { CourseFeeEntity } from '../course/course-fee.entity';
import { AccommodationEntity } from '../accommodation/accommodation.entity';
import { AirportTransferFeeEntity } from '../institute-branch-fee/airport-transfer/air-port-fee.entity';
import { SessionalFeeEntity } from '../institute-branch-fee/sessional/entity/sessional-fee.entity';
import { OneTimeFeeEntity } from '../institute-branch-fee/oneTime/entity/one-time-fee.entity';
import { TravelInsuranceFeeEntity } from '../institute-branch-fee/travel-insurance/travel-insurance-fee.entity';
import { TravelInsuranceEntity } from '../institute-branch-fee/travel-insurance/travel-insurance.entity';
import { CurrencyEntity } from '../finance/currency.entity';
import { DiscountBranchEntity } from '../institute-branch-fee/discount/discount-branch.entity';
import { AccommodationUnderAgeFeeEntity } from '../accommodation/accommodation-under-age-fee.entity';
import { CurrencyExchangeRateEntity } from '../finance/exchange-rate.entity';
import { QuotationEntity } from '../quotations/quotation.entity';
import { MoneyDetail, DiscountDetail, InstituteDiscountDetail } from '../finance/money-detail.embedded';
import { OrderDetailEntity } from './order-detail.entity';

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

  /**
   * Hierarchical link to individual order line items (Course, Acc, Fees, etc.).
   */
  @OneToMany(() => OrderDetailEntity, (detail) => detail.order, {
    cascade: true,
  })
  details: OrderDetailEntity[];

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
