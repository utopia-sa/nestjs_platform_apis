import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { RoleEnum } from '../role.enum';
import { UserEntity } from './user.entity';

@Entity('user_roles')
export class UserRoleEntity extends BaseEntity {
  @Column({
    type: 'enum',
    enum: RoleEnum,
    unique: true,
    nullable: false,
  })
  name: RoleEnum;

  @Column({ nullable: true })
  description: string;

  @OneToMany(() => UserEntity, (user) => user.role)
  users: UserEntity[];
}
