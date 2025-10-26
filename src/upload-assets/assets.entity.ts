import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from 'src/user/user.entity';
import { AssetTypeEntity } from './asset-type.entity';

@Entity('assets')
export class AssetEntity extends BaseEntity {
  @Column()
  fileId: string; // ImageKit unique asset identifier

  @Column()
  name: string; // filename or display name

  @Column()
  fileType: string; // image, video, etc.

  @Column()
  mime: string; // e.g. image/svg+xml

  @Column()
  url: string; // public asset URL

  @Column({ nullable: true })
  thumbnail: string; // thumbnail URL

  @Column({ nullable: true })
  filePath: string; // e.g. /system/front-end/chose-utopia/support.svg

  @Column({ nullable: true })
  size: number; // in bytes

  @Column({ nullable: true })
  width: number;

  @Column({ nullable: true })
  height: number;

  @Column({ nullable: true })
  versionId: string;

  @Column({ nullable: true })
  versionName: string;

  @Column({ type: 'boolean', default: false })
  isPrivateFile: boolean;

  @Column({ type: 'boolean', default: false })
  isSystem: boolean;

  @ManyToOne(() => AssetTypeEntity, { nullable: false })
  @JoinColumn()
  type: AssetTypeEntity;

  @ManyToOne(() => UserEntity, { nullable: true })
  @JoinColumn()
  user: UserEntity;
}
