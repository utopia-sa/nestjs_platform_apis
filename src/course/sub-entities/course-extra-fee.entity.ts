import { Entity, Column, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { CurrencyEntity } from 'src/finance/currency.entity';
import { CourseEntity } from '../course.entity';

@Entity('course_extra_fees')
export class CourseExtraFeeEntity extends BaseEntity {
  @Column()
  name: string;

  @Column()
  nameAr: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ type: 'date', nullable: false })
  startDate: Date;

  @Column({ type: 'date', nullable: false })
  endDate: Date;

  @Column()
  isCalcPerWeek: boolean;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  @ManyToOne(() => CourseEntity, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  course: CourseEntity;
}
