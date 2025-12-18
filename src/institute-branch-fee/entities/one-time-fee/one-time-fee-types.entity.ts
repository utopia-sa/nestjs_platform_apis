import { BaseEntity } from '../../../database/base-entity';
import { Column, Entity } from 'typeorm';

@Entity('institute_branch_one_time_fee_types')
export class OneTimeFeeTypeEntity extends BaseEntity {
  @Column({ unique: true, nullable: false })
  name: string;

  @Column({ nullable: true })
  nameAr: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ nullable: true })
  descriptionAr?: string;
}
