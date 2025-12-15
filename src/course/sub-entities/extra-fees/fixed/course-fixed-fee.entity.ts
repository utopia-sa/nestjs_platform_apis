// import { CourseEntity } from 'src/course/course.entity';
// import { CurrencyEntity } from 'src/finance/currency.entity';
// import { BaseEntity, Column, Entity, ManyToOne, Unique } from 'typeorm';
// import { CourseFixedFeeTypeEntity } from './course-fixed-fee-types.entity';

// @Entity('course_fixed_fees')
// @Unique(['course', 'type'])
// export class CourseFixedFeeEntity extends BaseEntity {
//   @ManyToOne(() => CourseFixedFeeTypeEntity, { nullable: false })
//   type: CourseFixedFeeTypeEntity;

//   @Column({ precision: 10, scale: 2 })
//   amount: number;

//   @ManyToOne(() => CurrencyEntity, { nullable: false })
//   currency: CurrencyEntity;

//   @ManyToOne(() => CourseEntity, { nullable: false, onDelete: 'CASCADE' })
//   course: CourseEntity;
// }
