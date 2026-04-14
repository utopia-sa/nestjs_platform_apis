import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../../database/base-entity';
import { BusinessProfileEntity } from './b2b-profile.entity';
import { UserEntity } from '../../../user/entities/user.entity';
import { ProfileStatusEnum } from '../profile-status.enum';

@Entity('business_profile_history')
export class BusinessProfileHistoryEntity extends BaseEntity {
  @ManyToOne(() => BusinessProfileEntity, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'business_profile_id' })
  businessProfile: BusinessProfileEntity;

  @Column({
    type: 'enum',
    enum: ProfileStatusEnum,
    enumName: 'profile_status_enum',
  })
  status: ProfileStatusEnum;

  @ManyToOne(() => UserEntity, { nullable: true })
  @JoinColumn()
  performedBy: UserEntity;

  @Column({ type: 'text', nullable: true })
  reason: string | null;

  @Column({ nullable: true })
  fieldName: string;

  @Column({ type: 'jsonb', nullable: true })
  oldValue: any;

  @Column({ type: 'jsonb', nullable: true })
  newValue: any;

  @Column({ type: 'jsonb', nullable: true })
  snapshot: any;
}
