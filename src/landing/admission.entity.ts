import { BaseEntity } from '../database/base-entity';
import { Entity, Column } from 'typeorm';

@Entity('admissions_types')
export class AdmissionTypeEntity extends BaseEntity {
  @Column({ nullable: false })
  name: string;

  @Column({ nullable: false })
  nameAr: string;
}
