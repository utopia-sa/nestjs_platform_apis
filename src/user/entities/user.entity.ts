import {
  Entity,
  Column,
  OneToOne,
  OneToMany,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Exclude } from 'class-transformer';

import { UserIdentifierTypeEnum } from '../user-identifier-type.enum';
import { UserRoleEntity } from './user-role.entity';
import { PlatformEntity } from './platform.entity';
import { BaseEntity } from '../../database/base-entity';
import { B2CProfileEntity } from '../../profile/b2c/entities/b2c-profile.entity';
import { BusinessProfileEntity } from '../../profile/b2b/entities/b2b-profile.entity';
import { OtpEntity } from '../../otp/otp.entity';
import { FavoriteEntity } from '../../favorite/favorite.entity';
import { OrderEntity } from '../../orders/orders.entity';
import { ProfileStatusEnum } from '../../profile/b2b/profile-status.enum';

@Entity('users')
@Index('IDX_UNIQUE_IDENTIFIER_PLATFORM', ['identifier', 'platform'], {
  unique: true,
  where: 'deleted_date IS NULL',
})
export class UserEntity extends BaseEntity {
  @Column({ nullable: false })
  identifier: string;

  @Column({
    type: 'enum',
    enum: UserIdentifierTypeEnum,
    nullable: false,
  })
  type: UserIdentifierTypeEnum;

  @ManyToOne(() => UserRoleEntity, (role) => role.users)
  @JoinColumn()
  role: UserRoleEntity;

  @OneToMany(() => OtpEntity, (otp) => otp.user)
  otps: OtpEntity[];

  @Column({ select: false })
  @Exclude()
  password: string;

  @OneToOne(() => B2CProfileEntity, (profile) => profile.user, {
    cascade: ['insert'],
  })
  profile: B2CProfileEntity;

  @OneToOne(
    () => BusinessProfileEntity,
    (businessProfile) => businessProfile.user,
    {
      cascade: ['insert'],
    },
  )
  businessProfile: BusinessProfileEntity;

  @ManyToOne(() => PlatformEntity, (platform) => platform.users)
  @JoinColumn({ name: 'platform_id' })
  platform: PlatformEntity;

  @OneToMany(() => FavoriteEntity, (fav) => fav.user)
  favorites: FavoriteEntity[];

  @OneToMany(() => OrderEntity, (order) => order.user)
  orders: OrderEntity[];

  @Column({ default: false })
  isActive: boolean;

  @Column({
    type: 'enum',
    enum: ProfileStatusEnum,
    nullable: true,
    default: null,
  })
  b2bProfileStatus: ProfileStatusEnum | null;
}
