import {
  Column,
  Entity,
  JoinColumn,
  ManyToMany, ManyToOne,
  OneToMany,
  OneToOne,
} from 'typeorm';

import { BaseEntity } from '../database/base-entity';

import { AIQueryable } from '../utils/decorator/ai.decorator';
import { InstituteBranchesEntity } from '../institute-branch/institute-branch.entity';
import { UserEntity } from '../user/user.entity';
import { SubCategoryEntity } from '../sub-category/sub-category.entity';
import { CourseFeeEntity } from './sub-entities/course-fee.entity';
import { CourseUnderAgeFeeEntity } from './sub-entities/extra-fees/under-age/course-under-age-fee.entity';
import { CourseFixedFeeEntity } from './sub-entities/extra-fees/fixed/course-fixed-fee.entity';
import { CourseSupplementFeeEntity } from './sub-entities/extra-fees/supplement/course-supplement-fee.entity';
import { PackageEntity } from 'src/package/entities/package.entity';

@Entity('courses')
@AIQueryable()
export class CourseEntity extends BaseEntity {
  @Column()
  name: string;

  @Column()
  nameAr: string;

  @Column()
  description: string;

  @Column()
  descriptionAr: string;

  @Column({ default: true })
  visibility: boolean;

  @Column()
  hoursPerWeek: number;

  @Column()
  lessonsPerWeek: number;

  @Column({ nullable: true })
  statingDate: Date;

  @Column({ nullable: true })
  endingDate: Date;

  @Column()
  minimumAge: number;

  @ManyToOne(() => SubCategoryEntity)
  @JoinColumn()
  subCategory: SubCategoryEntity;

  @ManyToOne(() => InstituteBranchesEntity)
  @JoinColumn()
  instituteBranch: InstituteBranchesEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;

  @OneToMany(() => CourseFeeEntity, (fee) => fee.course, {
    cascade: true,
  })
  fees: CourseFeeEntity[];

  @OneToMany(() => CourseFixedFeeEntity, (fee) => fee.course, {
    cascade: true,
  })
  fixedFees: CourseFixedFeeEntity[];

  @OneToMany(() => CourseSupplementFeeEntity, (fee) => fee.course, {
    cascade: true,
  })
  supplementFees: CourseSupplementFeeEntity[];

  @OneToOne(() => CourseUnderAgeFeeEntity, (fee) => fee.course)
  @JoinColumn()
  underAgeFee: CourseUnderAgeFeeEntity;

  @OneToMany(() => PackageEntity, (packages) => packages.course)
  packages: PackageEntity[];
}
