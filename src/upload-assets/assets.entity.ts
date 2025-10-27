import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from 'src/user/user.entity';
import { AssetTypeEntity } from './asset-type.entity';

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

  @ManyToOne(() => UserEntity, { nullable: true })
  @JoinColumn()
  user: UserEntity;
}
