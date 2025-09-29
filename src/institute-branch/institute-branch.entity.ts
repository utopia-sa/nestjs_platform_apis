import { Entity, Column, ManyToOne } from 'typeorm';
import { InstituteEntity } from '../institute/institute.entity';
import { CountryEntity } from '../location/country.entity';
import { CityEntity } from '../location/city.entity';
import { BaseEntity } from '../database/base-entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';

@Entity('institute_branches')
@AIQueryable()
export class InstituteBranchesEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  website: string;

  @Column('text', { array: true })
  phones: string[];

  @ManyToOne(() => CountryEntity)
  country: CountryEntity;

  @ManyToOne(() => CityEntity)
  city: CityEntity;

  @ManyToOne(() => InstituteEntity, (institute) => institute.branches)
  institute: InstituteEntity;

  @Column({ nullable: true })
  email: string;
}
