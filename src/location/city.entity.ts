import { Entity, Column, ManyToOne } from 'typeorm';
import { CountryEntity } from './country.entity';
import { BaseEntity } from '../database/base-entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';

@Entity('cities')
@AIQueryable()
export class CityEntity extends BaseEntity {
  @Column({ length: 100 })
  name: string;

  @Column()
  isoCode: string;

  @Column()
  latitude: string;

  @Column()
  longitude: string;

  @ManyToOne(() => CountryEntity, (country) => country.timezones, {
    onDelete: 'CASCADE',
  })
  country: CountryEntity;
}
