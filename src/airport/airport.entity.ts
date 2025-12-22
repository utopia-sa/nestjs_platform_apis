import { BaseEntity } from 'src/database/base-entity';
import { CityEntity } from 'src/location/city.entity';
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
