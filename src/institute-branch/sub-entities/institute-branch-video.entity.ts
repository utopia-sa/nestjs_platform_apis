import { Entity, Column, ManyToOne } from 'typeorm';
import { InstituteBranchesEntity } from '../institute-branch.entity';
import { BaseEntity } from '../../database/base-entity';

@Entity('institute_branch_videos')
export class InstituteBranchVideosEntity extends BaseEntity {
  @Column({ nullable: false })
  name: string;

  @Column({ nullable: true })
  nameAr: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  descriptionAr: string;

  @Column({ nullable: false })
  videoUrl: string;

  @ManyToOne(() => InstituteBranchesEntity, (branch) => branch.videos, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  instituteBranch: InstituteBranchesEntity;
}
