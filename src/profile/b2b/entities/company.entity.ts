import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { BaseEntity } from '../../../database/base-entity';
import { AssetEntity } from '../../../upload-assets/assets.entity';
import { CountryEntity } from 'src/location/entitites/country.entity';
import { CityEntity } from 'src/location/entitites/city.entity';
import { BusinessProfileEntity } from './b2b-profile.entity';

@Entity('companies')
export class CompanyEntity extends BaseEntity {
  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  postalCode: string;

  @Column({ nullable: true })
  address: string;

  @ManyToOne(() => CountryEntity, { nullable: true })
  @JoinColumn()
  country: CountryEntity;

  @ManyToOne(() => CityEntity, { nullable: true })
  @JoinColumn()
  city: CityEntity;

  @Column({ nullable: true })
  certificateUrl: string;

  @ManyToOne(() => AssetEntity, { nullable: true })
  @JoinColumn()
  certificate: AssetEntity;

  @OneToMany(() => BusinessProfileEntity, (profile) => profile.company)
  profiles: BusinessProfileEntity[];
}
