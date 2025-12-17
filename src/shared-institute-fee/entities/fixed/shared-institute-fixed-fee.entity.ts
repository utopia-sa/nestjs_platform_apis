import { Column, Entity, ManyToOne } from 'typeorm';

import { BaseEntity } from '../../../database/base-entity';
import { CurrencyEntity } from '../../../finance/currency.entity';
import { SharedInstituteFixedFeeTypeEntity } from './shared-institute-fixed-fee-types.entity';

@Entity('shared_institute_fixed_fees')
// @Unique(['course', 'type'])
export class SharedInstituteFixedFeeEntity extends BaseEntity {
  @ManyToOne(() => SharedInstituteFixedFeeTypeEntity, { nullable: false })
  type: SharedInstituteFixedFeeTypeEntity;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  // @ManyToOne(() => CourseEntity, { nullable: false, onDelete: 'CASCADE' })
  // course: CourseEntity;
}
