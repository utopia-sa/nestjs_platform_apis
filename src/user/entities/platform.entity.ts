import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { UserPlatformEntity } from './user-platform.entity';

@Entity('platforms')
export class PlatformEntity extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column({ nullable: true })
  description: string;

  @OneToMany(() => UserPlatformEntity, (userPlatform) => userPlatform.platform)
  userPlatforms: UserPlatformEntity[];
}
