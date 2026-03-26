import {
  Entity,
  Column,
  OneToOne,
  OneToMany,
  ManyToOne,
  ManyToMany,
  JoinColumn,
  JoinTable,
  Index,
} from 'typeorm';
import { Exclude } from 'class-transformer';

import { UserIdentifierTypeEnum } from '../user-identifier-type.enum';
import { UserRoleEntity } from './user-role.entity';
import { PlatformEntity } from './platform.entity';
import { BaseEntity } from '../../database/base-entity';
import { ProfileEntity } from '../../profile/entities/profile.entity';
import { BusinessProfileEntity } from '../../profile/entities/business-profile.entity';
import { OtpEntity } from '../../otp/otp.entity';
import { FavoriteEntity } from '../../favorite/favorite.entity';
import { OrderEntity } from '../../orders/orders.entity';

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

  @OneToOne(() => ProfileEntity, (profile) => profile.user, {
    cascade: ['insert'],
  })
  profile: ProfileEntity;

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
}
