import { Entity, Column, BeforeInsert, BeforeUpdate } from 'typeorm';
import { RoleEnum } from './role.enum';
import { BaseEntity } from 'src/database/base-entity';
import { Exclude } from 'class-transformer';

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

  // @Column()
  @Column({ select: false }) // 🔒 won't be selected unless explicitly requested
  @Exclude() // 🚫 excluded when returning JSON
  password: string;
}
