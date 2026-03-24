import { BaseEntity } from '../../database/base-entity';
import { Column, Entity } from 'typeorm';
import { AirPortFeeTypeEnum } from './air-port-fee-types.enum';

@Entity('ib_airport_transfer_fee_type')
export class AirportTransferFeeTypeEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({
    type: 'enum',
    enum: AirPortFeeTypeEnum,
    unique: true,
  })
  code: AirPortFeeTypeEnum;

  @Column({ nullable: true })
  nameAr: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  descriptionAr: string;

  @Column({ nullable: true })
  iconUrl: string;

  @Column({ nullable: true })
  inPackageDescription: string;

  @Column({ nullable: true })
  inPackageDescriptionAr: string;

  @Column({ nullable: true })
  inPackageIcon: string;

  @Column({ nullable: true, default: 1 })
  sortNumber: number;
}
