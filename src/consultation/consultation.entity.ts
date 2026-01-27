import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { CategoryEntity } from 'src/category/category.entity';
import { BaseEntity } from 'src/database/base-entity';
import { ConsultationReplyEntity } from './sub-entitites/reply.entity';

@Entity('consultation')
export class ConsultationEntity extends BaseEntity {
  @Column({ type: 'int', unique: true, generated: 'increment' })
  requestNumber: number;

  @Column({ nullable: false })
  fullName: string;

  @Column({ nullable: false })
  phoneNumber: string;

  @ManyToOne(() => CategoryEntity, (cat) => cat.Consultations)
  category: CategoryEntity;

  // @Column({ default: true })
  // visibility: boolean;

  @Column({ default: false })
  isReplied: boolean;

  @OneToMany(() => ConsultationReplyEntity, (reply) => reply.consultation, {
    cascade: true,
  })
  replies: ConsultationReplyEntity[];
}
