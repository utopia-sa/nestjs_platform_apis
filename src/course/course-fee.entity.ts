import { Entity, Column, ManyToOne, OneToMany } from 'typeorm';

import { BaseEntity } from '../database/base-entity';
import { CurrencyEntity } from '../finance/currency.entity';
import { CourseEntity } from './course.entity';
import { OrderEntity } from 'src/orders/orders.entity';
import { AIQueryable } from 'src/utils/decorator/ai.decorator';

@Entity('course_fees')
@AIQueryable()
export class CourseFeeEntity extends BaseEntity {
  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  nameAr: string;

  @Column({ nullable: false })
  fromWeeks: number;

  @Column({ nullable: false })
  toWeeks: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  // @Column()
  // isCalcPerWeek: boolean;
  @OneToMany(() => OrderEntity, (order) => order.courseFee)
  orders: OrderEntity[];

  @ManyToOne(() => CourseEntity, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  course: CourseEntity;
}
