import { BaseEntity } from '../../../database/base-entity';
import { CurrencyEntity } from '../../../finance/currency.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { SessionalTypeEntity } from './sessional-type.entity';
import { InstituteBranchesEntity } from '../../../institute-branch/institute-branch.entity';
import { OrderDetailEntity } from '../../../orders/order-detail.entity';
import { QuotationDetailEntity } from '../../../quotations/quotation-detail.entity';

@Entity('ib_sessional_fee')
// @Unique(['type', 'instituteBranch', 'deletedDate'])
@Index('unique_type_institute_branch_active', ['type', 'instituteBranch'], {
  unique: true,
  where: `"deleted_date" IS NULL`,
})
export class SessionalFeeEntity extends BaseEntity {
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ default: true })
  visibility: boolean;

  @CreateDateColumn()
  startDate: Date;

  @CreateDateColumn()
  endDate: Date;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  // @ManyToOne(() => SessionalTypeEntity, { nullable: false })
  // sessionalFee: SessionalTypeEntity;

  @ManyToOne(() => InstituteBranchesEntity, { nullable: false })
  instituteBranch: InstituteBranchesEntity;

  @OneToMany(() => OrderDetailEntity, (detail) => detail.sessionalFee)
  orderDetails: OrderDetailEntity[];

  @OneToMany(() => QuotationDetailEntity, (detail) => detail.sessionalFee)
  quotationDetails: QuotationDetailEntity[];

  @ManyToOne(() => SessionalTypeEntity, (type) => type.sessionalFees, {
    nullable: true,
  })
  type: SessionalTypeEntity;
}
