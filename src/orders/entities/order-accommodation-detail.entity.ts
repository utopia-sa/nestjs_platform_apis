import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { OrderEntity } from '../orders.entity';
import { AccommodationEntity } from '../../accommodation/accommodation.entity';
import { MoneyDetail } from '../../finance/money-detail.embedded';

@Entity('order_accommodation_details')
export class OrderAccommodationDetailEntity extends BaseEntity {
  @ManyToOne(() => OrderEntity, (o) => o.accommodationDetail, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'orderId' })
  order: OrderEntity;

  @ManyToOne(() => AccommodationEntity, { nullable: false })
  accommodation: AccommodationEntity;

  @Column({ default: 1, comment: 'Number of weeks' })
  quantity: number;

  @Column(() => MoneyDetail, { prefix: 'price_' })
  price: MoneyDetail;
}
