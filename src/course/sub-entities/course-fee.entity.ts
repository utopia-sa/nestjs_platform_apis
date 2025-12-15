import { Entity, Column, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { CurrencyEntity } from '../../finance/currency.entity';
import { CourseEntity } from '../course.entity';

@Entity('course_fees')
export class CourseFeeEntity extends BaseEntity {
  @Column()
  name: string;

  @Column()
  nameAr: string;

  @Column({ nullable: false })
  fromWeeks: number;

  @Column({ nullable: false })
  toWeeks: number;

  @Column({ nullable: false })
  amount: number;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  // @Column()
  // isCalcPerWeek: boolean;

  @ManyToOne(() => CourseEntity, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  course: CourseEntity;
}
