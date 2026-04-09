import { Entity, Column, OneToMany, Index } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { UserPlatformEntity } from './user-platform.entity';

@Entity('user_roles')
@Index(['name', 'platform'], { unique: true })
export class UserRoleEntity extends BaseEntity {
  @Column({
    nullable: false,
  })
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: false })
  platform: string;

  @OneToMany(() => UserPlatformEntity, (userPlatform) => userPlatform.role)
  userPlatforms: UserPlatformEntity[];
}
