import { BaseEntity } from '../../../database/base-entity';
import { Column, Entity, ManyToMany, ManyToOne, OneToMany } from 'typeorm';
import { OneTimeFeeTypeEntity } from './one-time-fee-type.entity';
import { CurrencyEntity } from '../../../finance/currency.entity';
import { InstituteBranchesEntity } from '../../../institute-branch/institute-branch.entity';
import { OrderDetailEntity } from '../../../orders/order-detail.entity';
import { QuotationDetailEntity } from '../../../quotations/quotation-detail.entity';

@Entity('ib_one_time_fees')
export class OneTimeFeeEntity extends BaseEntity {
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @ManyToOne(() => OneTimeFeeTypeEntity, { nullable: false })
  type: OneTimeFeeTypeEntity;

  @Column({ default: true })
  visibility: boolean;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  @ManyToOne(() => InstituteBranchesEntity, { nullable: false })
  instituteBranch: InstituteBranchesEntity;

  @OneToMany(() => OrderDetailEntity, (detail) => detail.oneTimeFee)
  orderDetails: OrderDetailEntity[];

  @OneToMany(() => QuotationDetailEntity, (detail) => detail.oneTimeFee)
  quotationDetails: QuotationDetailEntity[];
}
