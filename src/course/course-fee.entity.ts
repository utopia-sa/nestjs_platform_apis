import { Entity, Column, ManyToOne, OneToMany } from 'typeorm';

import { BaseEntity } from '../database/base-entity';
import { CurrencyEntity } from '../finance/currency.entity';
import { CourseEntity } from './course.entity';
import { OrderDetailEntity } from '../orders/order-detail.entity';
import { QuotationDetailEntity } from '../quotations/quotation-detail.entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';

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
  @OneToMany(() => OrderDetailEntity, (detail) => detail.courseFee)
  orderDetails: OrderDetailEntity[];

  @OneToMany(() => QuotationDetailEntity, (detail) => detail.courseFee)
  quotationDetails: QuotationDetailEntity[];

  @ManyToOne(() => CourseEntity, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  course: CourseEntity;
}
