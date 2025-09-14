import { Entity, Column, BeforeInsert, BeforeUpdate } from 'typeorm';
import { RoleEnum } from './role.enum';
import { BaseEntity } from 'src/database/base-entity';

@Entity('users')
export class UserEntity extends BaseEntity {
  @Column()
  username: string;

  @Column()
  email: string;

  @Column()
  mobile: string;

  @Column()
  role: RoleEnum;

  @Column()
  password: string;

  // Optional: method to compare plain password with hashed one
}
