import { BaseEntity } from 'src/database/base-entity';
import { Column, Entity } from 'typeorm';

@Entity('ib_airport_transfer_fee_type')
export class AirportTransferFeeTypeEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  nameAr: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  descriptionAr: string;
}
