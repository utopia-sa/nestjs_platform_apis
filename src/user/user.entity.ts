import { Entity, Column } from 'typeorm';
import { RoleEnum } from './role.enum';
import { BaseEntity } from '../database/base-entity';
import { Exclude } from 'class-transformer';

@Entity('users')
export class UserEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  phone: string;

  @Column()
  role: RoleEnum;

  // @Column()
  @Column({ select: false }) // 🔒 won't be selected unless explicitly requested
  @Exclude() // 🚫 excluded when returning JSON
  password: string;
}
