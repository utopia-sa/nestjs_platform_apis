import { Entity, Column, OneToMany, ManyToMany, JoinTable } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { UserEntity } from './user.entity';
import { PlatformEntity } from './platform.entity';

@Entity('roles')
export class RoleEntity extends BaseEntity {
  @Column({
    nullable: false,
    unique: true,
  })
  name: string;

  @OneToMany(() => UserEntity, (user) => user.role)
  users: UserEntity[];

  @ManyToMany(() => PlatformEntity, (platform) => platform.roles)
  @JoinTable({
    name: 'role_platforms',
    joinColumn: { name: 'role_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'platform_id', referencedColumnName: 'id' },
  })
  allowedPlatforms: PlatformEntity[];
}
