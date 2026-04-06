import { BaseEntity } from '../../database/base-entity';
import { Column, Entity, Index, ManyToOne, OneToMany } from 'typeorm';
import { AirportTransferFeeTypeEntity } from './air-port-transfer-fee-type.entity';
import { CurrencyEntity } from '../../finance/currency.entity';
import { InstituteBranchesEntity } from '../../institute-branch/institute-branch.entity';
import { AirportEntity } from '../../airport/airport.entity';
import { OrderAirportDetailEntity } from '../../orders/entities/order-airport-detail.entity';
import { QuotationAirportDetailEntity } from '../../quotations/entities/quotation-airport-detail.entity';

@Entity('ib_airport_transfer_fee')
// @Unique(['type', 'airport', 'instituteBranch'])
@Index('IDX_UNIQUE_AIRPORT_FEE', ['type', 'airport', 'instituteBranch'], {
  unique: true,
  where: '"deleted_date" IS NULL',
})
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

  @OneToMany(() => OrderAirportDetailEntity, (detail) => detail.airportFee)
  orderDetails: OrderAirportDetailEntity[];

  @OneToMany(() => QuotationAirportDetailEntity, (detail) => detail.airportFee)
  quotationDetails: QuotationAirportDetailEntity[];
}
