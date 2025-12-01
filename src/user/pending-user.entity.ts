import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { UserIdentifierTypeEnum } from './user-identifier-type.enum';
import { OtpEntity } from 'src/otp/otp.entity';

@Entity('pending_users')
export class PendingUserEntity extends BaseEntity {
  @Column({ nullable: false })
  identifier: string;

  @Column({ enum: UserIdentifierTypeEnum, nullable: false })
  type: UserIdentifierTypeEnum;

  @Column({ type: 'boolean', default: false })
  isVerified: boolean;

  @Column({ type: 'timestamp' })
  expiresAt: Date;

  @OneToMany(() => OtpEntity, (otp) => otp.pendingUser)
  otps: OtpEntity[];
}
