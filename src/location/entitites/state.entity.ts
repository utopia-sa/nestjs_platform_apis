import { Entity, Column, ManyToOne } from 'typeorm';
import { CountryEntity } from './country.entity';
import { BaseEntity } from '../../database/base-entity';
import { AIQueryable } from '../../utils/decorator/ai.decorator';

@Entity('states')
@AIQueryable()
export class StateEntity extends BaseEntity {
  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  nameAr: string;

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
