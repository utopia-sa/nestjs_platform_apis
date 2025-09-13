import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { RoleEnum } from './role.enum';
import { BaseEntity } from 'src/database/base-entity';

@Entity()
export class UserEntity extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  username: string;

  @Column()
  password: string;

  @Column()
  email: string;

  @Column()
  mobile: string;

  @Column()
  role: RoleEnum;
}
