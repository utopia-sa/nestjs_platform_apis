import { Entity, Column, ManyToOne } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from '../user/entities/user.entity';
import { OtpPurposeEnum } from './otp-purpose.enum';
import { PlatformEnum } from '../auth/platform.enum';

@Entity('otps')
export class OtpEntity extends BaseEntity {
  // Used for registration OTPs (no user record yet)
  @Column({ nullable: true })
  identifier: string;

  @Column({ type: 'enum', enum: PlatformEnum, nullable: true })
  platform: PlatformEnum;

  // Used for user-linked OTPs (e.g. password reset)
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
