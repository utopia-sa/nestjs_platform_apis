import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { InstituteBranchesEntity } from '../institute-branch.entity';
import { BaseEntity } from '../../database/base-entity';
import { AssetEntity } from 'src/upload-assets/assets.entity';

@Entity('institute_branch_images')
export class InstituteBranchImagesEntity extends BaseEntity {
  @Column({ nullable: false })
  imgUrl: string;

  @ManyToOne(() => InstituteBranchesEntity, (branch) => branch.images, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  instituteBranch: InstituteBranchesEntity;

  @ManyToOne(() => AssetEntity, { nullable: true })
  @JoinColumn()
  asset: AssetEntity;
}
