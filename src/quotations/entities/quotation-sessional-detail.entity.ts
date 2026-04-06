import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { QuotationEntity } from '../quotation.entity';
import { SessionalFeeEntity } from '../../institute-branch-fee/sessional/entity/sessional-fee.entity';
import { MoneyDetail } from '../../finance/money-detail.embedded';

@Entity('quotation_sessional_details')
export class QuotationSessionalDetailEntity extends BaseEntity {
  @ManyToOne(() => QuotationEntity, (q) => q.sessionalDetails, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'quotationId' })
  quotation: QuotationEntity;

  @ManyToOne(() => SessionalFeeEntity, { nullable: false })
  sessionalFee: SessionalFeeEntity;

  @Column({ default: 1 })
  quantity: number;

  @Column(() => MoneyDetail, { prefix: 'price_' })
  price: MoneyDetail;
}
