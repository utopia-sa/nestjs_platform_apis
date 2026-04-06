import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { OrderEntity } from '../orders.entity';
import { AirportTransferFeeEntity } from '../../institute-branch-fee/airport-transfer/air-port-fee.entity';
import { MoneyDetail } from '../../finance/money-detail.embedded';

@Entity('order_airport_details')
export class OrderAirportDetailEntity extends BaseEntity {
  @ManyToOne(() => OrderEntity, (o) => o.airportDetail, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'orderId' })
  order: OrderEntity;

  @ManyToOne(() => AirportTransferFeeEntity, { nullable: false })
  airportFee: AirportTransferFeeEntity;

  @Column({ default: 1 })
  quantity: number;

  @Column(() => MoneyDetail, { prefix: 'price_' })
  price: MoneyDetail;
}
