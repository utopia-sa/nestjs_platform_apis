import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { AssetTypeEnum } from './asset-type.enum';

@Entity('asset-type')
export class AssetTypeEntity extends BaseEntity {
  @Column({
    type: 'enum',
    enum: AssetTypeEnum,
  })
  name: AssetTypeEnum;
}
