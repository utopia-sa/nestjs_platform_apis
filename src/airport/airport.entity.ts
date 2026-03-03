import { BaseEntity } from '../database/base-entity';
import { CityEntity } from '../location/entitites/city.entity';
import { Column, Entity, ManyToOne } from 'typeorm';

@Entity('airport')
export class AirportEntity extends BaseEntity {
  @Column({ nullable: false })
  name: string;

  @Column({ nullable: true })
  nameAr: string;

  @Column({ default: true })
  visibility: boolean;

  @ManyToOne(() => CityEntity, { nullable: false })
  city: CityEntity;
}
