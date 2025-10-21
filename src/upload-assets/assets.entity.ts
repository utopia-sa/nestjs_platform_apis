import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from 'src/user/user.entity';

@Entity('assets')
export class AssetEntity extends BaseEntity {
  @Column()
  publicId: string;

  @Column({ nullable: true })
  folder: string;

  @Column()
  format: string;

  @Column({ nullable: true })
  version: number;

  @Column()
  url: string;

  @Column()
  secureUrl: string;

  @Column({ nullable: true })
  displayName: string;

  @Column({ type: 'boolean', default: false })
  isSystem: boolean;

  @ManyToOne(() => UserEntity, { nullable: true })
  @JoinColumn({ name: 'userId' })
  user: UserEntity;
}
