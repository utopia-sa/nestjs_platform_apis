import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { QuotationEntity } from '../quotation.entity';
import { AirportTransferFeeEntity } from '../../institute-branch-fee/airport-transfer/air-port-fee.entity';
import { MoneyDetail } from '../../finance/money-detail.embedded';

@Entity('quotation_airport_details')
export class QuotationAirportDetailEntity extends BaseEntity {
  @ManyToOne(() => QuotationEntity, (q) => q.airportDetail, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'quotationId' })
  quotation: QuotationEntity;

  @ManyToOne(() => AirportTransferFeeEntity, { nullable: false })
  airportFee: AirportTransferFeeEntity;

  @Column({ default: 1 })
  quantity: number;

  @Column(() => MoneyDetail, { prefix: 'price_' })
  price: MoneyDetail;
}
