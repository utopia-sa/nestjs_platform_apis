import {
  Entity,
  Column,
  OneToMany,
  Index,
  ManyToOne,
  JoinColumn,
  OneToOne,
} from 'typeorm';
import { Exclude } from 'class-transformer';

import { UserIdentifierTypeEnum } from '../user-identifier-type.enum';
import { BaseEntity } from '../../database/base-entity';
import { OtpEntity } from '../../otp/otp.entity';
import { FavoriteEntity } from '../../favorite/favorite.entity';
import { OrderEntity } from '../../orders/orders.entity';
import { RoleEntity } from './role.entity';
import { B2CProfileEntity } from '../../profile/b2c/entities/b2c-profile.entity';
import { BusinessProfileEntity } from '../../profile/b2b/entities/b2b-profile.entity';

@Entity('users')
@Index('IDX_UNIQUE_IDENTIFIER', ['identifier'], {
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

  @ManyToOne(() => RoleEntity, (role) => role.users)
  @JoinColumn({ name: 'role_id' })
  role: RoleEntity;

  @OneToMany(() => OtpEntity, (otp) => otp.user)
  otps: OtpEntity[];

  @Column({ select: false })
  @Exclude()
  password: string;

  @OneToMany(() => FavoriteEntity, (fav) => fav.user)
  favorites: FavoriteEntity[];

  @OneToMany(() => OrderEntity, (order) => order.user)
  orders: OrderEntity[];

  @OneToOne(() => B2CProfileEntity, (profile) => profile.user)
  profile: B2CProfileEntity;

  @OneToOne(() => BusinessProfileEntity, (profile) => profile.user)
  businessProfile: BusinessProfileEntity;

  @ManyToOne(() => UserEntity, (user) => user.createdUsers, { nullable: true })
  @JoinColumn({ name: 'created_by_id' })
  createdBy: UserEntity;

  @OneToMany(() => UserEntity, (user) => user.createdBy)
  createdUsers: UserEntity[];

  @Column({ default: true })
  isActive: boolean;
}
