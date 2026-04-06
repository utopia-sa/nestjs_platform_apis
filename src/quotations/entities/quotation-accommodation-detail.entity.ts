import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { QuotationEntity } from '../quotation.entity';
import { AccommodationEntity } from '../../accommodation/accommodation.entity';
import { MoneyDetail } from '../../finance/money-detail.embedded';

@Entity('quotation_accommodation_details')
export class QuotationAccommodationDetailEntity extends BaseEntity {
  @ManyToOne(() => QuotationEntity, (q) => q.accommodationDetail, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'quotationId' })
  quotation: QuotationEntity;

  @ManyToOne(() => AccommodationEntity, { nullable: false })
  accommodation: AccommodationEntity;

  @Column({ default: 1, comment: 'Number of weeks' })
  quantity: number;

  @Column(() => MoneyDetail, { prefix: 'price_' })
  price: MoneyDetail;
}
