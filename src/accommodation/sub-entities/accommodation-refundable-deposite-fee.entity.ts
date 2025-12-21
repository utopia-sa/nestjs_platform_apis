import { Entity, Column, ManyToOne, OneToOne } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { CurrencyEntity } from 'src/finance/currency.entity';
import { AccommodationEntity } from '../accommodation.entity';

// import { AccommodationFeeTypeEntity } from './accommodation-fee-type.entity';

@Entity('accommodation_deposit_fees')
export class AccommodationDepositFeeEntity extends BaseEntity {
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
