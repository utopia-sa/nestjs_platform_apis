import { Entity, Column, ManyToOne } from 'typeorm';
import { CountryEntity } from './country.entity';
import { BaseEntity } from '../../database/base-entity';
import { AIQueryable } from '../../utils/decorator/ai.decorator';

@Entity('timezones')
@AIQueryable()
export class TimezoneEntity extends BaseEntity {
  @Column({ length: 100 })
  zoneName: string;

  @Column('int')
  gmtOffset: number;

  @Column({ length: 20 })
  gmtOffsetName: string;

  @Column({ length: 10 })
  abbreviation: string;

  @Column({ length: 100 })
  tzName: string;

  @ManyToOne(() => CountryEntity, (country) => country.timezones, {
    onDelete: 'CASCADE',
  })
  country: CountryEntity;
}
