import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../database/base-entity';

@Entity('asset-type')
export class AssetTypeEntity extends BaseEntity {
  @Column()
  name: string;
}
