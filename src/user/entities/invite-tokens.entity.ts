import { Entity, Column, OneToOne, JoinColumn } from 'typeorm';
import { PendingUserEntity } from './pending-user.entity';
import { BaseEntity } from '../../database/base-entity';

@Entity('invite_tokens')
export class InviteTokenEntity extends BaseEntity {
  @Column({ unique: true })
  token: string;

  @OneToOne(() => PendingUserEntity, { nullable: true })
  @JoinColumn()
  pendingUser: PendingUserEntity;
}
