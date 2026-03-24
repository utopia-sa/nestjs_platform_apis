import {
  Entity,
  Column,
  OneToMany,
  OneToOne,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { UserRoleEntity } from './user-role.entity';
import { BaseEntity } from '../../database/base-entity';
import { UserIdentifierTypeEnum } from '../user-identifier-type.enum';
import { OtpEntity } from '../../otp/otp.entity';
import { InviteTokenEntity } from './invite-tokens.entity';

@Entity('pending_users')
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

  @OneToOne(() => InviteTokenEntity, (inviteToken) => inviteToken.pendingUser, {
    nullable: true,
  })
  inviteToken?: InviteTokenEntity;
}
