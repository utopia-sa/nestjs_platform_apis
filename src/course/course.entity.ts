import { Column, Entity, JoinColumn, ManyToMany, ManyToOne } from 'typeorm';
import { BaseEntity } from '../database/base-entity';

import { AIQueryable } from '../utils/decorator/ai.decorator';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { UserEntity } from 'src/user/user.entity';
import { SubCategoryEntity } from 'src/sub-category/sub-category.entity';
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
  service: SubCategoryEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;

  @ManyToOne(() => PackageEntity)
  packages: PackageEntity[];
}
