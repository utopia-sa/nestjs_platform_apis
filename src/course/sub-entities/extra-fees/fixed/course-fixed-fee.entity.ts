import { Entity, ManyToOne, Unique } from 'typeorm';

import { CurrencyEntity } from '../../../../finance/currency.entity';
import { BaseEntity } from '../../../../database/base-entity';

import { CourseEntity } from '../../../course.entity';
import { CourseFixedFeeTypeEntity } from './course-fixed-fee-types.entity';

@Entity('course_fixed_fees')
@Unique(['course', 'type'])
export class CourseFixedFeeEntity extends BaseEntity {
  @ManyToOne(() => CourseFixedFeeTypeEntity, { nullable: false })
  type: CourseFixedFeeTypeEntity;

  //   @Column({ type: 'decimal', precision: 10, scale: 2 })
  //   amount: number;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  @ManyToOne(() => CourseEntity, { nullable: false, onDelete: 'CASCADE' })
  course: CourseEntity;
}
