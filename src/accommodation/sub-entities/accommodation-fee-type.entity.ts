import { BaseEntity } from '../../database/base-entity';
import { Entity, Column } from 'typeorm';

@Entity('accommodation_fee_types')
export class AccommodationFeeTypeEntity extends BaseEntity {
  @Column({ nullable: false })
  name: string; // e.g. "Standard,Deposit,Placement"

  @Column({ nullable: false })
  nameAr: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  descriptionAr: string;
}
