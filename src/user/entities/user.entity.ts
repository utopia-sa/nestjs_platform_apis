import {
  Entity,
  Column,
  OneToMany,
  Index,
} from 'typeorm';
import { Exclude } from 'class-transformer';

import { UserIdentifierTypeEnum } from '../user-identifier-type.enum';
import { BaseEntity } from '../../database/base-entity';
import { OtpEntity } from '../../otp/otp.entity';
import { FavoriteEntity } from '../../favorite/favorite.entity';
import { OrderEntity } from '../../orders/orders.entity';
import { UserPlatformEntity } from './user-platform.entity';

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

  @OneToMany(() => UserPlatformEntity, (userPlatform) => userPlatform.user)
  userPlatforms: UserPlatformEntity[];

  @OneToMany(() => OtpEntity, (otp) => otp.user)
  otps: OtpEntity[];

  @Column({ select: false })
  @Exclude()
  password: string;

  @OneToMany(() => FavoriteEntity, (fav) => fav.user)
  favorites: FavoriteEntity[];

  @OneToMany(() => OrderEntity, (order) => order.user)
  orders: OrderEntity[];
}
