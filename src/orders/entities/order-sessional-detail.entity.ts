import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { OrderEntity } from '../orders.entity';
import { SessionalFeeEntity } from '../../institute-branch-fee/sessional/entity/sessional-fee.entity';
import { MoneyDetail } from '../../finance/money-detail.embedded';

@Entity('order_sessional_details')
export class OrderSessionalDetailEntity extends BaseEntity {
  @ManyToOne(() => OrderEntity, (o) => o.sessionalDetails, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'orderId' })
  order: OrderEntity;

  @ManyToOne(() => SessionalFeeEntity, { nullable: false })
  sessionalFee: SessionalFeeEntity;

  @Column({ default: 1 })
  quantity: number;

  @Column(() => MoneyDetail, { prefix: 'price_' })
  price: MoneyDetail;
}
