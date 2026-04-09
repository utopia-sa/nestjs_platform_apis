import { Entity, Column, ManyToMany } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { RoleEntity } from './role.entity';

@Entity('platforms')
export class PlatformEntity extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @ManyToMany(() => RoleEntity, (role) => role.allowedPlatforms)
  roles: RoleEntity[];
}
