import {
  Entity,
  Column,
  OneToOne,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { BaseEntity } from '../../../database/base-entity';
import { UserEntity } from '../../../user/entities/user.entity';
import { AssetEntity } from '../../../upload-assets/assets.entity';
import { CountryEntity } from 'src/location/entitites/country.entity';
import { CityEntity } from 'src/location/entitites/city.entity';
import { ProfileStatusEnum } from '../profile-status.enum';
import { ProfileChangeRequestEntity } from './profile-change-request.entity';
import { CompanyEntity } from './company.entity';

@Entity('business_profiles')
export class BusinessProfileEntity extends BaseEntity {
  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  jobTitle?: string;

  @Column({ nullable: true })
  office?: string;

  @ManyToOne(() => CompanyEntity, (company) => company.profiles, {
    nullable: true,
  })
  @JoinColumn()
  company: CompanyEntity;

  @Column({ nullable: false, default: false })
  isApproved: boolean;

  @ManyToOne(() => UserEntity, { nullable: true })
  @JoinColumn()
  approvedBy: UserEntity;

  @OneToOne(() => UserEntity, (user) => user.businessProfile)
  @JoinColumn()
  user: UserEntity;

  @Column({
    type: 'enum',
    enum: ProfileStatusEnum,
    enumName: 'profile_status_enum',
    default: ProfileStatusEnum.INIT,
    nullable: true,
  })
  status: ProfileStatusEnum;

  // @Column({ type: 'text', nullable: true })
  // rejectionReason: string | null;

  @Column({ type: 'jsonb', nullable: true })
  pendingData: any;

  @OneToMany(
    () => ProfileChangeRequestEntity,
    (request) => request.businessProfile,
  )
  changeRequests: ProfileChangeRequestEntity[];
}
