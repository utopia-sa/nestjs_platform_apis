import { Column, Entity, ManyToOne, Unique } from 'typeorm';

import { CurrencyEntity } from '../../../../finance/currency.entity';

import { CourseEntity } from '../../../course.entity';
import { CourseSupplementFeeTypeEntity } from './course-supplement-fee-types.entity';
import { BaseEntity } from '../../../../database/base-entity';

@Entity('course_supplement_fees')
@Unique(['course', 'type'])
export class CourseSupplementFeeEntity extends BaseEntity {
  @ManyToOne(() => CourseSupplementFeeTypeEntity, { nullable: false })
  type: CourseSupplementFeeTypeEntity;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ type: 'date' })
  startDate: Date;

  @Column({ type: 'date' })
  endDate: Date;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  @ManyToOne(() => CourseEntity, { nullable: false, onDelete: 'CASCADE' })
  course: CourseEntity;
}
