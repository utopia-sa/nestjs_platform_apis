import { Entity, Index, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { PackageEntity } from './package.entity';
import { PackageDurationEntity } from './package-duration.entity';
import { CourseFeeEntity } from '../../course/course-fee.entity';

@Entity('package_duration_map')
// @Unique(['package', 'duration'])
@Index('IDX_UNIQUE_PACKAGE_DURATION_MAP', ['package', 'duration'], {
  unique: true,
  where: '"deleted_date" IS NULL',
})
export class PackageDurationMapEntity extends BaseEntity {
  @ManyToOne(() => PackageEntity, { nullable: false, onDelete: 'CASCADE' })
  package: PackageEntity;

  @ManyToOne(() => PackageDurationEntity, { nullable: false })
  duration: PackageDurationEntity;

  @ManyToOne(() => CourseFeeEntity, { nullable: false })
  courseFee: CourseFeeEntity;

  // (Optional) Add overrides:
  // @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  // customFee: number;
}
