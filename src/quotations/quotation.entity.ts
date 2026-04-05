import {
  Column,
  Entity,
  ManyToOne,
  OneToOne,
  OneToMany,
} from 'typeorm';
import { PackageEntity } from '../package/entities/package.entity';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from '../user/entities/user.entity';
import { CurrencyEntity } from '../finance/currency.entity';
import { CurrencyExchangeRateEntity } from '../finance/exchange-rate.entity';
import { OrderEntity } from '../orders/orders.entity';
import { MoneyDetail, DiscountDetail, InstituteDiscountDetail } from '../finance/money-detail.embedded';
import { QuotationDetailEntity } from './quotation-detail.entity';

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

  // @ManyToOne(() => PackageEntity, { nullable: true })
  // package?: PackageEntity;

  @Column({ default: false })
  isUser: boolean;

  @ManyToOne(() => UserEntity, { nullable: true })
  user: UserEntity;

  // ── Hierarchy Relationship ──────────────────────────────────────────

  @OneToMany(() => QuotationDetailEntity, (detail) => detail.quotation, {
    cascade: true,
  })
  details: QuotationDetailEntity[];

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
