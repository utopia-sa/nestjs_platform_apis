import { BaseEntity } from 'src/database/base-entity';
import { Column, Entity, ManyToOne, Unique } from 'typeorm';
import { AirportTransferFeeTypeEntity } from './air-port-transfer-fee-type.entity';
import { CurrencyEntity } from 'src/finance/currency.entity';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { AirportEntity } from 'src/airport/airport.entity';

@Entity('ib_airport_transfer_fee')
@Unique(['type', 'airport', 'instituteBranch']) // <-- Add this line
export class AirportTransferFeeEntity extends BaseEntity {
  @Column({ default: true })
  visibility: boolean;

  @ManyToOne(() => AirportTransferFeeTypeEntity, { nullable: false })
  type: AirportTransferFeeTypeEntity;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  @ManyToOne(() => AirportEntity, { nullable: false })
  airport: AirportEntity;

  @ManyToOne(() => InstituteBranchesEntity, {
    nullable: false,
  })
  instituteBranch: InstituteBranchesEntity;
}
