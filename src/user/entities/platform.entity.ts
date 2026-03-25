import { Entity, Column, ManyToMany } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { UserEntity } from './user.entity';

@Entity('platforms')
export class PlatformEntity extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column({ nullable: true })
  description: string;

  @ManyToMany(() => UserEntity, (user) => user.platforms)
  users: UserEntity[];
}
