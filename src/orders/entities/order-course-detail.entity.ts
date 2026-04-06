import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { OrderEntity } from '../orders.entity';
import { CourseEntity } from '../../course/course.entity';
import { CourseFeeEntity } from '../../course/course-fee.entity';
import { MoneyDetail } from '../../finance/money-detail.embedded';

@Entity('order_course_details')
export class OrderCourseDetailEntity extends BaseEntity {
  @ManyToOne(() => OrderEntity, (o) => o.courseDetail, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'orderId' })
  order: OrderEntity;

  @ManyToOne(() => CourseEntity, { nullable: false })
  course: CourseEntity;

  @ManyToOne(() => CourseFeeEntity, { nullable: false })
  courseFee: CourseFeeEntity;

  @Column({ default: 1, comment: 'Number of weeks' })
  quantity: number;

  @Column(() => MoneyDetail, { prefix: 'price_' })
  price: MoneyDetail;
}
