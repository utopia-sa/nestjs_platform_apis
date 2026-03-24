import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { RoleEnum } from '../role.enum';
import { UserEntity } from './user.entity';

@Entity('user_roles')
export class UserRoleEntity extends BaseEntity {
  @Column({
    unique: true,
    nullable: false,
  })
  name: string;

  @Column({ nullable: true })
  description: string;

  @OneToMany(() => UserEntity, (user) => user.role)
  users: UserEntity[];
}
