import { Entity, ManyToOne } from 'typeorm';

import { PackageEntity } from './package.entity';
import { CourseFeeEntity } from '../../course/course-fee.entity';
import { BaseEntity } from '../../database/base-entity';

@Entity('package_course_fees')
export class PackageCourseFeeEntity extends BaseEntity {
  @ManyToOne(() => PackageEntity, (pkg) => pkg.packageCourseFees, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  package: PackageEntity;

  @ManyToOne(() => CourseFeeEntity, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  courseFee: CourseFeeEntity;
}
