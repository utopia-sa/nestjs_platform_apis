import { Entity, Column, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { CurrencyEntity } from 'src/finance/currency.entity';
import { CourseEntity } from '../course.entity';

@Entity('course_fees')
export class CourseFeeEntity extends BaseEntity {
  //   @ManyToOne(() => AccommodationFeeTypeEntity, { nullable: false })
  //   feeType: AccommodationFeeTypeEntity;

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

  @ManyToOne(() => CourseEntity, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  course: CourseEntity;
}
