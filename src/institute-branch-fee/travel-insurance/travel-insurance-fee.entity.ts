import { Entity, Column, ManyToOne, OneToMany } from 'typeorm';
import { OrderDetailEntity } from '../../orders/order-detail.entity';
import { QuotationDetailEntity } from '../../quotations/quotation-detail.entity';

import { BaseEntity } from '../../database/base-entity';
import { CurrencyEntity } from '../../finance/currency.entity';
import { TravelInsuranceEntity } from './travel-insurance.entity';

@Entity('ib_travel_insurance_fees')
export class TravelInsuranceFeeEntity extends BaseEntity {
  @Column({ nullable: false })
  fromWeeks: number;

  @Column({ nullable: false })
  toWeeks: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  @ManyToOne(() => TravelInsuranceEntity, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  travelInsurance: TravelInsuranceEntity;

  @OneToMany(() => OrderDetailEntity, (detail) => detail.travelInsuranceFee)
  orderDetails: OrderDetailEntity[];

  @OneToMany(() => QuotationDetailEntity, (detail) => detail.travelInsuranceFee)
  quotationDetails: QuotationDetailEntity[];
}
