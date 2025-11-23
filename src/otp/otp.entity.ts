import { Entity, Column, ManyToOne } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { PendingUserEntity } from 'src/user/pending-user.entity';
import { UserEntity } from 'src/user/user.entity';

@Entity('otps')
export class OtpEntity extends BaseEntity {
  @ManyToOne(() => PendingUserEntity, { nullable: true, onDelete: 'CASCADE' })
  pendingUser: PendingUserEntity;

  @ManyToOne(() => UserEntity, { nullable: true, onDelete: 'CASCADE' })
  user: UserEntity;

  @Column()
  otpCode: string;

  @Column({ type: 'timestamp' })
  expiresAt: Date;

  @Column({ default: false })
  isUsed: boolean;
}
