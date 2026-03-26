import {
  Entity,
  Column,
  OneToMany,
  OneToOne,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { UserRoleEntity } from './user-role.entity';
import { BaseEntity } from '../../database/base-entity';
import { UserIdentifierTypeEnum } from '../user-identifier-type.enum';
import { OtpEntity } from '../../otp/otp.entity';
import { InviteTokenEntity } from './invite-tokens.entity';
import { PlatformEnum } from '../../auth/platform.enum';

@Entity('pending_users')
@Index('IDX_UNIQUE_PENDING_USER', ['identifier', 'platform'], {
  unique: true,
  where: 'deleted_date IS NULL',
})
export class PendingUserEntity extends BaseEntity {
  @Column({ nullable: false })
  identifier: string;

  @Column({ enum: UserIdentifierTypeEnum, nullable: false })
  type: UserIdentifierTypeEnum;

  @ManyToOne(() => UserRoleEntity)
  @JoinColumn()
  role: UserRoleEntity;

  @OneToMany(() => OtpEntity, (otp) => otp.pendingUser)
  otps: OtpEntity[];

  @Column({ default: false })
  isInvited: boolean;

  @Column({ enum: PlatformEnum, nullable: true })
  platform: PlatformEnum;

  @OneToOne(() => InviteTokenEntity, (inviteToken) => inviteToken.pendingUser, {
    nullable: true,
  })
  inviteToken?: InviteTokenEntity;
}
