import { CourseEntity } from '../../../course.entity';
import { CurrencyEntity } from '../../../../finance/currency.entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToOne } from 'typeorm';
import { BaseEntity } from '../../../../database/base-entity';

@Entity('course_under_age_fees')
export class CourseUnderAgeFeeEntity extends BaseEntity {
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column()
  maxAge: number;

  @ManyToOne(() => CurrencyEntity)
  currency: CurrencyEntity;

  @OneToOne(() => CourseEntity)
  @JoinColumn()
  course: CourseEntity;
}
