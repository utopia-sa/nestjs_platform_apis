import { Column, Entity, ManyToOne } from 'typeorm';

import { BaseEntity } from '../../../database/base-entity';
import { CurrencyEntity } from '../../../finance/currency.entity';

@Entity('shared_institute_under_age_fees')
export class SharedInstituteUnderAgeFeeEntity extends BaseEntity {
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column()
  maxAge: number;

  @ManyToOne(() => CurrencyEntity)
  currency: CurrencyEntity;

  // @OneToOne(() => CourseEntity)
  // @JoinColumn()
  // course: CourseEntity;
}
