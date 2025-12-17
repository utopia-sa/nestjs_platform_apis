import { BaseEntity } from '../../../database/base-entity';
import { Column, Entity } from 'typeorm';

@Entity('shared_institute_fixed_fee_types')
export class SharedInstituteFixedFeeTypeEntity extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column({ unique: true })
  nameAr: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ nullable: true })
  descriptionAr?: string;
}
