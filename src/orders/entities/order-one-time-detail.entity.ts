import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { OrderEntity } from '../orders.entity';
import { OneTimeFeeEntity } from '../../institute-branch-fee/oneTime/entity/one-time-fee.entity';
import { MoneyDetail } from '../../finance/money-detail.embedded';

@Entity('order_one_time_details')
export class OrderOneTimeDetailEntity extends BaseEntity {
  @ManyToOne(() => OrderEntity, (o) => o.oneTimeDetails, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'orderId' })
  order: OrderEntity;

  @ManyToOne(() => OneTimeFeeEntity, { nullable: false })
  oneTimeFee: OneTimeFeeEntity;

  @Column({ default: 1 })
  quantity: number;

  @Column(() => MoneyDetail, { prefix: 'price_' })
  price: MoneyDetail;
}
