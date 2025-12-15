// import { CourseEntity } from 'src/course/course.entity';
// import { CurrencyEntity } from 'src/finance/currency.entity';
// import { BaseEntity, Column, Entity, ManyToOne } from 'typeorm';

// @Entity('course_under_age_fees')
// export class CourseUnderAgeFeeEntity extends BaseEntity {
//   @Column({ precision: 10, scale: 2 })
//   amount: number;

//   @Column()
//   maxAge: number;

//   @ManyToOne(() => CurrencyEntity, { nullable: false })
//   currency: CurrencyEntity;

//   @ManyToOne(() => CourseEntity, { nullable: false, onDelete: 'CASCADE' })
//   course: CourseEntity;
// }
