import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { CategoryEntity } from 'src/category/category.entity';
import { CountryEntity } from 'src/location/entitites/country.entity';

@Entity('forms')
export class FormEntity extends BaseEntity {
  @Column()
  fullName: string;

  @ManyToOne(() => CountryEntity, { nullable: false }) // establish relation
  @JoinColumn({ name: 'nationality_id' })
  nationality: CountryEntity;

  @ManyToOne(() => CategoryEntity, { nullable: false }) // establish relation
  @JoinColumn({ name: 'admission_id' })
  admission: CategoryEntity;

  @Column()
  phone: string;

  @Column({ type: 'boolean' })
  isPushedToCrm: boolean;
}
