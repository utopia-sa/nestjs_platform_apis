import { BaseEntity } from 'src/database/base-entity';
import { Entity, Column, OneToMany } from 'typeorm';
import { PartnerApplicationReplyEntity } from './partner-application-reply.entity';

// export enum ApplicationStatus {
//   PENDING = 'pending',
//   APPROVED = 'approved',
//   REJECTED = 'rejected',
// }

@Entity('partner_applications')
export class PartnerApplicationEntity extends BaseEntity {
  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @Column()
  jobTitle: string;

  @Column()
  instituteName: string;

  @Column()
  country: string;

  @Column()
  city: string;

  @Column()
  postalCode: string;

  @Column()
  address: string;

  @Column({ default: false, type: 'boolean' })
  isReplied: boolean;

  @OneToMany(
    () => PartnerApplicationReplyEntity,
    (reply) => reply.partnerApplication,
    {
      cascade: true,
    },
  )
  replies: PartnerApplicationReplyEntity[];
}
