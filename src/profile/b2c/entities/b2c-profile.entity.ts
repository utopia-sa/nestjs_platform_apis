import { Entity, Column, OneToOne, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../database/base-entity';
import { UserPlatformEntity } from '../../../user/entities/user-platform.entity';
import { AssetEntity } from '../../../upload-assets/assets.entity';
import { CountryEntity } from 'src/location/entitites/country.entity';
import { CityEntity } from 'src/location/entitites/city.entity';

@Entity('profiles')
export class B2CProfileEntity extends BaseEntity {
  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  legalName: string;

  @Column({ nullable: true })
  nationality: string;

  @Column({ nullable: true })
  age: string;

  @Column({ nullable: true })
  bio: string;

  // @Column({ nullable: true })
  // country: string;

  // @Column({ nullable: true })
  // city: string;

  @ManyToOne(() => CountryEntity, { nullable: true })
  @JoinColumn()
  country: CountryEntity;

  @ManyToOne(() => CityEntity, { nullable: true })
  @JoinColumn()
  city: CityEntity;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  avatarUrl: string;

  @ManyToOne(() => AssetEntity, { nullable: true })
  @JoinColumn()
  avatar: AssetEntity;

  @OneToOne(() => UserPlatformEntity, (userPlatform) => userPlatform.profile)
  @JoinColumn()
  userPlatform: UserPlatformEntity;
}
