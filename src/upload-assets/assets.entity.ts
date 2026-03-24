import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from '../user/entities/user.entity';
import { AssetTypeEntity } from './asset-type.entity';
import { InstituteBranchesEntity } from '../institute-branch/institute-branch.entity';

@Entity('assets')
export class AssetEntity extends BaseEntity {
  @Column()
  providerIdentifier: string;

  @Column()
  name: string;

  @Column()
  size: string;

  @Column()
  filePath: string;

  @Column()
  url: string;

  @Column()
  fileType: string;

  @ManyToOne(() => AssetTypeEntity, { nullable: false })
  @JoinColumn()
  type: AssetTypeEntity;

  @Column({ type: 'varchar', length: 255 })
  sortableKey: string;

  @ManyToOne(() => UserEntity, { nullable: true })
  @JoinColumn()
  user: UserEntity;

  @ManyToOne(() => InstituteBranchesEntity, (institute) => institute.assets)
  instituteBranch: InstituteBranchesEntity;
}
