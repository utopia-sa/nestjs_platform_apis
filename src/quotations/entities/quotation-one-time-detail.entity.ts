import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { QuotationEntity } from '../quotation.entity';
import { OneTimeFeeEntity } from '../../institute-branch-fee/oneTime/entity/one-time-fee.entity';
import { MoneyDetail } from '../../finance/money-detail.embedded';

@Entity('quotation_one_time_details')
export class QuotationOneTimeDetailEntity extends BaseEntity {
  @ManyToOne(() => QuotationEntity, (q) => q.oneTimeDetails, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'quotationId' })
  quotation: QuotationEntity;

  @ManyToOne(() => OneTimeFeeEntity, { nullable: false })
  oneTimeFee: OneTimeFeeEntity;

  @Column({ default: 1 })
  quantity: number;

  @Column(() => MoneyDetail, { prefix: 'price_' })
  price: MoneyDetail;
}
