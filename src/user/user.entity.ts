import { Entity, Column, OneToOne } from 'typeorm';
import { RoleEnum } from './role.enum';
import { BaseEntity } from '../database/base-entity';
import { Exclude } from 'class-transformer';
import { ProfileEntity } from '../profile/profile.entity';

@Entity('users')
export class UserEntity extends BaseEntity {
  @Column({ nullable: true })
  identifier: string;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  phone: string;

  @Column({ default: RoleEnum.USER })
  role: RoleEnum;

  @Column({ select: false })
  @Exclude()
  password: string;

  @OneToOne(() => ProfileEntity, (profile) => profile.user, {
    cascade: ['insert'],
  })
  profile: ProfileEntity;
}
