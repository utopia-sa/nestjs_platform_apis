import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';

import { BaseEntity } from '../database/base-entity';

import { AIQueryable } from '../utils/decorator/ai.decorator';
import { InstituteBranchesEntity } from '../institute-branch/institute-branch.entity';
// import { UserEntity } from '../user/user.entity';
import { SubCategoryEntity } from '../sub-category/sub-category.entity';

import { PackageEntity } from '../package/entities/package.entity';
import { CourseFeeEntity } from './course-fee.entity';
import { CascadeSoftDelete } from '../utils/typeorm/cascade-soft-delete.decorator';
import { OrderCourseDetailEntity } from '../orders/entities/order-course-detail.entity';
import { QuotationCourseDetailEntity } from '../quotations/entities/quotation-course-detail.entity';

@Entity('courses')
@AIQueryable()
@CascadeSoftDelete('packages', 'fees')
export class CourseEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  nameAr: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  descriptionAr: string;

  @Column({ default: true })
  visibility: boolean = true;

  @Column({ nullable: false })
  hoursPerWeek: number;

  @Column({ nullable: false })
  lessonsPerWeek: number;

  @Column({ nullable: false })
  startingDate: Date;

  @Column({ nullable: false })
  endingDate: Date;

  @Column()
  minimumAge: number;

  @ManyToOne(() => SubCategoryEntity)
  @JoinColumn()
  subCategory: SubCategoryEntity;

  @ManyToOne(() => InstituteBranchesEntity)
  @JoinColumn()
  instituteBranch: InstituteBranchesEntity;

  // @ManyToOne(() => UserEntity)
  // @JoinColumn()
  // owner: UserEntity;

  // currency:
  @OneToMany(() => OrderCourseDetailEntity, (detail) => detail.course)
  orderDetails: OrderCourseDetailEntity[];

  @OneToMany(() => QuotationCourseDetailEntity, (detail) => detail.course)
  quotationDetails: QuotationCourseDetailEntity[];

  @OneToMany(() => CourseFeeEntity, (fee) => fee.course, {
    cascade: true,
  })
  fees: CourseFeeEntity[];

  @OneToMany(() => PackageEntity, (packages) => packages.course)
  packages: PackageEntity[];
}
