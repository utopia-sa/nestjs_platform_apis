import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { PlatformEnum } from '../../auth/platform.enum';

@Entity('invite_tokens')
export class InviteTokenEntity extends BaseEntity {
  @Column({ unique: true })
  token: string;

  @Column()
  identifier: string;

  @Column({ type: 'enum', enum: PlatformEnum })
  platform: PlatformEnum;
}
