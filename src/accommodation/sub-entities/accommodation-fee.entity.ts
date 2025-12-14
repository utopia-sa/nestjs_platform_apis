import { Entity, Column, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { CurrencyEntity } from 'src/finance/currency.entity';
import { AccommodationEntity } from '../accommodation.entity';

import { AccommodationFeeTypeEntity } from './accommodation-fee-type.entity';

@Entity('accommodation_fees')
export class AccommodationFeeEntity extends BaseEntity {
  @ManyToOne(() => AccommodationFeeTypeEntity, { nullable: false })
  feeType: AccommodationFeeTypeEntity;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  @Column({ type: 'date', nullable: false })
  startDate: Date;

  @Column({ type: 'date', nullable: false })
  endDate: Date;

  @Column()
  isCalcPerWeek: boolean;

  @ManyToOne(() => AccommodationEntity, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  accommodation: AccommodationEntity;
}
