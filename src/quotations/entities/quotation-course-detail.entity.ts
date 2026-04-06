import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { QuotationEntity } from '../quotation.entity';
import { CourseEntity } from '../../course/course.entity';
import { CourseFeeEntity } from '../../course/course-fee.entity';
import { MoneyDetail } from '../../finance/money-detail.embedded';

@Entity('quotation_course_details')
export class QuotationCourseDetailEntity extends BaseEntity {
  @ManyToOne(() => QuotationEntity, (q) => q.courseDetail, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'quotationId' })
  quotation: QuotationEntity;

  @ManyToOne(() => CourseEntity, { nullable: false })
  course: CourseEntity;

  @ManyToOne(() => CourseFeeEntity, { nullable: false })
  courseFee: CourseFeeEntity;

  @Column({ default: 1, comment: 'Number of weeks' })
  quantity: number;

  @Column(() => MoneyDetail, { prefix: 'price_' })
  price: MoneyDetail;
}
