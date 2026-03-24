import { Column, Entity, ManyToOne } from 'typeorm';
import { ConsultationEntity } from '../consultation.entity';
import { UserEntity } from '../../user/entities/user.entity'; // adjust path as needed
import { BaseEntity } from '../../database/base-entity';

@Entity('consultation_reply')
export class ConsultationReplyEntity extends BaseEntity {
  @Column({ nullable: true })
  content: string;

  @ManyToOne(() => ConsultationEntity, (consultation) => consultation.replies)
  consultation: ConsultationEntity;

  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
  repliedBy: UserEntity;
}
