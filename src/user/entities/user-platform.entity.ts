import { Entity, Column, ManyToOne, JoinColumn, OneToOne } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { UserEntity } from './user.entity';
import { PlatformEntity } from './platform.entity';
import { UserRoleEntity } from './user-role.entity';
import { B2CProfileEntity } from '../../profile/b2c/entities/b2c-profile.entity';
import { BusinessProfileEntity } from '../../profile/b2b/entities/b2b-profile.entity';
import { ProfileStatusEnum } from '../../profile/b2b/profile-status.enum';

@Entity('user_platforms')
export class UserPlatformEntity extends BaseEntity {
  @ManyToOne(() => UserEntity, (user) => user.userPlatforms)
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @ManyToOne(() => PlatformEntity, (platform) => platform.userPlatforms)
  @JoinColumn({ name: 'platform_id' })
  platform: PlatformEntity;

  @ManyToOne(() => UserRoleEntity, (role) => role.userPlatforms)
  @JoinColumn({ name: 'role_id' })
  role: UserRoleEntity;

  @Column({ default: true })
  isActive: boolean;

  @Column({
    type: 'enum',
    enum: ProfileStatusEnum,
    nullable: true,
    default: null,
  })
  b2bProfileStatus: ProfileStatusEnum | null;

  @OneToOne(() => B2CProfileEntity, (profile) => profile.userPlatform, {
    cascade: ['insert'],
  })
  profile: B2CProfileEntity;

  @OneToOne(() => BusinessProfileEntity, (profile) => profile.userPlatform, {
    cascade: ['insert'],
  })
  businessProfile: BusinessProfileEntity;
}
