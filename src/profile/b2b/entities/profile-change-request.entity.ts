import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { BaseEntity } from '../../../database/base-entity';
import { BusinessProfileEntity } from './b2b-profile.entity';
import { UserEntity } from '../../../user/entities/user.entity';
import { ProfileStatusEnum } from '../profile-status.enum';
import { ProfileChangeFieldEntity } from './profile-change-field.entity';
import { UpdateBusinessProfileDto } from '../dto/update-b2b-profile.dto';

@Entity('profile_change_requests')
export class ProfileChangeRequestEntity extends BaseEntity {
  @ManyToOne(() => BusinessProfileEntity, (profile) => profile.changeRequests, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'business_profile_id' })
  businessProfile: BusinessProfileEntity;

  @Column({
    type: 'enum',
    enum: ProfileStatusEnum,
    enumName: 'profile_status_enum',
    nullable: true,
  })
  status: ProfileStatusEnum;

  @ManyToOne(() => UserEntity, { nullable: true })
  @JoinColumn()
  performedBy: UserEntity;

  @Column({ nullable: true })
  performingComment: string;

  @Column({ type: 'text', nullable: true })
  reason: string | null;

  @Column({ type: 'jsonb', nullable: true })
  snapshot: UpdateBusinessProfileDto;

  @Column({ type: 'jsonb', nullable: true })
  prevSnapShot: UpdateBusinessProfileDto;

  @OneToMany(() => ProfileChangeFieldEntity, (field) => field.request)
  fields: ProfileChangeFieldEntity[];
}
