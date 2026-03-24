import { Column, Entity, ManyToOne } from 'typeorm';

import { UserEntity } from '../user/entities/user.entity'; // adjust path as needed
import { BaseEntity } from '../database/base-entity';
import { PartnerApplicationEntity } from './partner-application.entity';

@Entity('partner_application_reply')
export class PartnerApplicationReplyEntity extends BaseEntity {
  @Column({ nullable: true })
  content: string;

  @ManyToOne(
    () => PartnerApplicationEntity,
    (consultation) => consultation.replies,
  )
  partnerApplication: PartnerApplicationEntity;

  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
  repliedBy: UserEntity;
}
