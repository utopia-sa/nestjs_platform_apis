import { Entity, Column, ManyToOne } from 'typeorm';
import { StateEntity } from './state.entity';
import { CountryEntity } from './country.entity';
import { BaseEntity } from '../database/base-entity';
import { AIQueryable } from 'src/utils/decorator/ai.decorator';

@Entity('cities')
@AIQueryable()
export class CityEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  nameAr: string;

  @Column()
  latitude: string;

  @Column()
  longitude: string;

  @Column({ default: true })
  isEnabled: boolean;

  @ManyToOne(() => StateEntity, (state) => state.id, {
    nullable: true,
    eager: true,
  })
  state: StateEntity;

  @ManyToOne(() => CountryEntity, (country) => country.id, { eager: true })
  country: CountryEntity;
}
