import { Entity, Column, ManyToOne, OneToMany } from 'typeorm';

import { AIQueryable } from '../../utils/decorator/ai.decorator';
import { InstituteBranchesEntity } from '../../institute-branch/institute-branch.entity';
import { BaseEntity } from '../../database/base-entity';
import { StateEntity } from './state.entity';
import { CountryEntity } from './country.entity';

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

  @Column({ nullable: false, unique: true })
  compositeKey: string;

  @ManyToOne(() => StateEntity, (state) => state.id, {
    nullable: true,
  })
  state: StateEntity;

  @ManyToOne(() => CountryEntity, (country) => country.id)
  country: CountryEntity;

  @OneToMany(() => InstituteBranchesEntity, (branch) => branch.city)
  branch: InstituteBranchesEntity[];
}
