import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { AdmissionTypeEntity } from './admission.entity';

@Entity('forms')
export class FormEntity extends BaseEntity {
  @Column()
  fullName: string;

  @Column()
  nationalityIso: string;

  @ManyToOne(() => AdmissionTypeEntity) // establish relation
  @JoinColumn()
  admissionType: AdmissionTypeEntity;

  @Column()
  phone: string;

  @Column({ type: 'boolean' })
  isPushedToCrm: boolean;
}
