import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../../database/base-entity';
import { ProfileChangeRequestEntity } from './profile-change-request.entity';

@Entity('profile_change_fields')
export class ProfileChangeFieldEntity extends BaseEntity {
  @ManyToOne(() => ProfileChangeRequestEntity, (request) => request.fields, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'request_id' })
  request: ProfileChangeRequestEntity;

  @Column()
  fieldName: string;

  @Column({ type: 'jsonb', nullable: true })
  oldValue: any;

  @Column({ type: 'jsonb', nullable: true })
  newValue: any;
}
