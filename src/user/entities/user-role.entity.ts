import { Entity, Column, OneToMany, Index } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { B2C_ROLES, B2B_ROLES } from '../role.enum';
import { UserEntity } from './user.entity';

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

  @OneToMany(() => UserEntity, (user) => user.role)
  users: UserEntity[];
}
