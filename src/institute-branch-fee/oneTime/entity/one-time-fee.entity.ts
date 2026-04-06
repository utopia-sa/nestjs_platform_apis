import { BaseEntity } from '../../../database/base-entity';
import { Column, Entity, ManyToMany, ManyToOne, OneToMany } from 'typeorm';
import { OneTimeFeeTypeEntity } from './one-time-fee-type.entity';
import { CurrencyEntity } from '../../../finance/currency.entity';
import { InstituteBranchesEntity } from '../../../institute-branch/institute-branch.entity';
import { OrderOneTimeDetailEntity } from '../../../orders/entities/order-one-time-detail.entity';
import { QuotationOneTimeDetailEntity } from '../../../quotations/entities/quotation-one-time-detail.entity';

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

  @OneToMany(() => OrderOneTimeDetailEntity, (detail) => detail.oneTimeFee)
  orderDetails: OrderOneTimeDetailEntity[];

  @OneToMany(() => QuotationOneTimeDetailEntity, (detail) => detail.oneTimeFee)
  quotationDetails: QuotationOneTimeDetailEntity[];
}
