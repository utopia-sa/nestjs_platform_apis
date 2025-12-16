import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from '../database/base-entity';

import { AIQueryable } from '../utils/decorator/ai.decorator';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { UserEntity } from 'src/user/user.entity';
import { SubCategoryEntity } from 'src/sub-category/sub-category.entity';
import { CourseFeeEntity } from './sub-entities/course-fee.entity';
import { CourseExtraFeeEntity } from './sub-entities/course-extra-fee.entity';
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

  @ManyToOne(() => InstituteBranchesEntity)
  @JoinColumn()
  instituteBranch: InstituteBranchesEntity;

  @ManyToOne(() => SubCategoryEntity)
  @JoinColumn()
  subCategory: SubCategoryEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;

  @OneToMany(() => CourseFeeEntity, (fee) => fee.course, {
    cascade: true,
  })
  fees: CourseFeeEntity[];

  @OneToMany(() => CourseExtraFeeEntity, (fee) => fee.course, {
    cascade: true,
  })
  extraFees: CourseExtraFeeEntity[];

  @OneToMany(() => PackageEntity, (packages) => packages.course)
  packages: PackageEntity[];
}
