import { Entity, Column, OneToOne, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from '../user/user.entity';
import { AssetEntity } from 'src/upload-assets/assets.entity';

@Entity('profiles')
export class ProfileEntity extends BaseEntity {
  @Column()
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

  // @Column({ nullable: true })
  // avatarUrl: string;

  @Column({ nullable: true })
  bio: string;

  @Column({ nullable: true })
  country: string;

  @Column({ nullable: true })
  city: string;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  avatarUrl: string;

  @ManyToOne(() => AssetEntity, { nullable: true })
  @JoinColumn()
  avatar: AssetEntity;

  @OneToOne(() => UserEntity, (user) => user.profile)
  @JoinColumn()
  user: UserEntity;
}
