import { Entity, Column, ManyToOne, OneToOne } from 'typeorm';

import { CurrencyEntity } from 'src/finance/currency.entity';
import { BaseEntity } from '../database/base-entity';
import { AccommodationEntity } from './accommodation.entity';
import { AIQueryable } from 'src/utils/decorator/ai.decorator';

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
}
