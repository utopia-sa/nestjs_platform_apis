import { Entity, Column, ManyToOne, OneToMany } from 'typeorm';
import { OrderTravelInsDetailEntity } from '../../orders/entities/order-travel-ins-detail.entity';
import { QuotationTravelInsDetailEntity } from '../../quotations/entities/quotation-travel-ins-detail.entity';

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

  @OneToMany(() => OrderTravelInsDetailEntity, (detail) => detail.travelInsuranceFee)
  orderDetails: OrderTravelInsDetailEntity[];

  @OneToMany(() => QuotationTravelInsDetailEntity, (detail) => detail.travelInsuranceFee)
  quotationDetails: QuotationTravelInsDetailEntity[];
}
