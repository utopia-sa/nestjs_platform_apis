import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from 'src/user/user.entity';
import { InstituteTypeEnum } from './institute-type.enum';
import { CountryEntity } from 'src/location/country.entity';

@Entity('institutes')
export class InstituteEntity extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column()
  website: string;

  @Column()
  type: InstituteTypeEnum;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;

  @ManyToOne(() => CountryEntity)
  @JoinColumn()
  country: CountryEntity;

  @Column()
  city: string;

  @Column()
  phone: string;
}
