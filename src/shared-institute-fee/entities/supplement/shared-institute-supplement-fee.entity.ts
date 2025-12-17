import { Column, Entity, ManyToOne, Unique } from 'typeorm';

import { BaseEntity } from '../../../database/base-entity';
import { CurrencyEntity } from '../../../finance/currency.entity';
import { SharedInstituteSupplementFeeTypeEntity } from './shared-institute-supplement-fee-types.entity';

@Entity('shared_institute_supplement_fees')
// @Unique(['course', 'type'])
export class SharedInstituteSupplementFeeEntity extends BaseEntity {
  @ManyToOne(() => SharedInstituteSupplementFeeTypeEntity, { nullable: false })
  type: SharedInstituteSupplementFeeTypeEntity;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ type: 'date' })
  startDate: Date;

  @Column({ type: 'date' })
  endDate: Date;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  // @ManyToOne(() => CourseEntity, { nullable: false, onDelete: 'CASCADE' })
  // course: CourseEntity;
}
