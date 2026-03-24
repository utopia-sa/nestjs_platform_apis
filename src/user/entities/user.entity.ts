import { Entity, Column, OneToOne, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { UserRoleEntity } from './user-role.entity';
import { BaseEntity } from '../../database/base-entity';
import { Exclude } from 'class-transformer';
import { ProfileEntity } from '../../profile/profile.entity';
import { UserIdentifierTypeEnum } from '../user-identifier-type.enum';
import { OtpEntity } from '../../otp/otp.entity';
import { FavoriteEntity } from '../../favorite/favorite.entity';
import { OrderEntity } from '../../orders/orders.entity';

@Entity('users')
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
  @JoinColumn({ name: 'roleId' })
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

  @OneToMany(() => FavoriteEntity, (fav) => fav.user)
  favorites: FavoriteEntity[];

  @OneToMany(() => OrderEntity, (order) => order.user)
  orders: OrderEntity[];
}
