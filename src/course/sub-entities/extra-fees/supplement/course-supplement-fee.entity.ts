// import { CourseEntity } from 'src/course/course.entity';
// import { CurrencyEntity } from 'src/finance/currency.entity';
// import { BaseEntity, Column, Entity, ManyToOne, Unique } from 'typeorm';
// import { CourseSupplementFeeTypeEntity } from './course-supplement-fee-types.entity';

// @Entity('course_supplement_fees')
// @Unique(['course', 'type'])
// export class CourseSupplementFeeEntity extends BaseEntity {
//   @ManyToOne(() => CourseSupplementFeeTypeEntity, { nullable: false })
//   type: CourseSupplementFeeTypeEntity;

//   @Column({ precision: 10, scale: 2 })
//   amount: number;

//   @Column({ type: 'date' })
//   startDate: Date;

//   @Column({ type: 'date' })
//   endDate: Date;

//   @ManyToOne(() => CurrencyEntity, { nullable: false })
//   currency: CurrencyEntity;

//   @ManyToOne(() => CourseEntity, { nullable: false, onDelete: 'CASCADE' })
//   course: CourseEntity;
// }
