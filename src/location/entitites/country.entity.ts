import { BaseEntity } from '../../database/base-entity';
import { AIQueryable } from '../../utils/decorator/ai.decorator';
import { Entity, Column, OneToMany } from 'typeorm';
import { TimezoneEntity } from './timezone.entity';
import { StateEntity } from './state.entity';

// import { BaseEntity } from '../database/base-entity';
// import { TimezoneEntity } from './timezone.entity';
// import { StateEntity } from './state.entity';
// import { AIQueryable } from '../utils/decorator/ai.decorator';

@Entity('countries')
@AIQueryable()
export class CountryEntity extends BaseEntity {
  @Column({ length: 100 })
  name: string;

  @Column({ length: 100 })
  nameAr: string;

  @Column({ length: 100, nullable: true })
  nameLowerCase: string;

  @Column({ length: 2, unique: true })
  isoCode: string;

  @Column({ length: 10, nullable: true })
  flag: string;

  @Column({ length: 10, nullable: true })
  phoneCode: string;

  @Column({ length: 10, nullable: true })
  currency: string;

  @Column('decimal', { precision: 10, scale: 8, nullable: true })
  latitude: number;

  @Column('decimal', { precision: 11, scale: 8, nullable: true })
  longitude: number;

  @Column({ type: 'boolean', default: false })
  isAllowed: boolean;

  @OneToMany(() => TimezoneEntity, (timezone) => timezone.country, {
    cascade: true,
  })
  timezones: TimezoneEntity[];

  @OneToMany(() => StateEntity, (city) => city.country, {
    cascade: true,
  })
  cities: StateEntity[];
}
