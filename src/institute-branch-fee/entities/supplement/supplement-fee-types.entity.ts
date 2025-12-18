import { BaseEntity } from '../../../database/base-entity';
import { Column, Entity } from 'typeorm';

@Entity('institute_branch_supplement_fee_types')
export class SupplementFeeTypeEntity extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column({ nullable: true })
  nameAr: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ nullable: true })
  descriptionAr?: string;
}
