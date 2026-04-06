import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { QuotationEntity } from '../quotation.entity';
import { AccommodationUnderAgeFeeEntity } from '../../accommodation/accommodation-under-age-fee.entity';
import { MoneyDetail } from '../../finance/money-detail.embedded';

@Entity('quotation_under_age_acc_details')
export class QuotationUnderAgeAccDetailEntity extends BaseEntity {
  @ManyToOne(() => QuotationEntity, (q) => q.underAgeAccDetail, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'quotationId' })
  quotation: QuotationEntity;

  @ManyToOne(() => AccommodationUnderAgeFeeEntity, { nullable: false })
  underAgeAccommodation: AccommodationUnderAgeFeeEntity;

  @Column({ default: 1 })
  quantity: number;

  @Column(() => MoneyDetail, { prefix: 'price_' })
  price: MoneyDetail;
}
