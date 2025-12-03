import { Entity, Column, ManyToOne, Check } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { PendingUserEntity } from 'src/user/pending-user.entity';
import { UserEntity } from 'src/user/user.entity';
import { OtpPurposeEnum } from './otp-purpose.enum';

@Entity('otps')
@Check(`"pending_user_id" IS NOT NULL OR "user_id" IS NOT NULL`)
// "pending_user_id" IS NOT NULL OR "user_id" IS NOT NULL
export class OtpEntity extends BaseEntity {
  @ManyToOne(() => PendingUserEntity, { nullable: true })
  pendingUser: PendingUserEntity;

  @ManyToOne(() => UserEntity, { nullable: true })
  user: UserEntity;

  @Column({ type: 'enum', enum: OtpPurposeEnum })
  purpose: OtpPurposeEnum;

  @Column()
  otpCode: string;

  @Column({ type: 'timestamp' })
  expiresAt: Date;

  @Column({ default: false })
  isVerified: boolean;
}
