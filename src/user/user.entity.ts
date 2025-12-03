import { Entity, Column, OneToOne, OneToMany } from 'typeorm';
import { RoleEnum } from './role.enum';
import { BaseEntity } from '../database/base-entity';
import { Exclude } from 'class-transformer';
import { ProfileEntity } from '../profile/profile.entity';
import { UserIdentifierTypeEnum } from './user-identifier-type.enum';
import { OtpEntity } from 'src/otp/otp.entity';

@Entity('users')
export class UserEntity extends BaseEntity {
  @Column({ nullable: false })
  identifier: string;

  @Column({
    enum: UserIdentifierTypeEnum,
    nullable: false,
    default: UserIdentifierTypeEnum.Email,
  })
  type: UserIdentifierTypeEnum;
  // @Column({ unique: true })
  // email: string;

  // @Column({ unique: true })
  // phone: string;

  @Column({ default: RoleEnum.USER })
  role: RoleEnum;

  @OneToMany(() => OtpEntity, (otp) => otp.pendingUser)
  otps: OtpEntity[];

  @Column({ select: false })
  @Exclude()
  password: string;

  @OneToOne(() => ProfileEntity, (profile) => profile.user, {
    cascade: ['insert'],
  })
  profile: ProfileEntity;
}
