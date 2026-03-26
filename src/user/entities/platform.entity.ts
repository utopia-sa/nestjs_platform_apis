import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { UserEntity } from './user.entity';

@Entity('platforms')
export class PlatformEntity extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column({ nullable: true })
  description: string;

  @OneToMany(() => UserEntity, (user) => user.platform)
  users: UserEntity[];
}
