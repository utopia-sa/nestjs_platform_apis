import { Entity, Column, ManyToOne, OneToOne, OneToMany } from 'typeorm';
import { OrderUnderAgeAccDetailEntity } from '../orders/entities/order-under-age-acc-detail.entity';
import { QuotationUnderAgeAccDetailEntity } from '../quotations/entities/quotation-under-age-acc-detail.entity';

import { CurrencyEntity } from '../finance/currency.entity';
import { BaseEntity } from '../database/base-entity';
import { AccommodationEntity } from './accommodation.entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';

// import { AccommodationFeeTypeEntity } from './accommodation-fee-type.entity';

@Entity('accommodation_underAge_fees')
@AIQueryable()
export class AccommodationUnderAgeFeeEntity extends BaseEntity {
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  @OneToOne(() => AccommodationEntity, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  accommodation: AccommodationEntity;

  @OneToMany(() => OrderUnderAgeAccDetailEntity, (detail) => detail.underAgeAccommodation)
  orderDetails: OrderUnderAgeAccDetailEntity[];

  @OneToMany(() => QuotationUnderAgeAccDetailEntity, (detail) => detail.underAgeAccommodation)
  quotationDetails: QuotationUnderAgeAccDetailEntity[];
}
