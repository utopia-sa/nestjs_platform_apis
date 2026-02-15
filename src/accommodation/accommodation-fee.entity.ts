import { Entity, Column, ManyToOne } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { CurrencyEntity } from 'src/finance/currency.entity';
import { AccommodationEntity } from './accommodation.entity';
import { AIQueryable } from 'src/utils/decorator/ai.decorator';

// import { AccommodationFeeTypeEntity } from './accommodation-fee-type.entity';

@Entity('accommodation_fees')
@AIQueryable()
export class AccommodationFeeEntity extends BaseEntity {
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  amount: number;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  @Column({ nullable: false })
  fromWeeks: number;

  @Column({ nullable: false })
  toWeeks: number;

  @ManyToOne(() => AccommodationEntity, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  accommodation: AccommodationEntity;
}
