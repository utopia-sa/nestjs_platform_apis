import { BaseEntity } from '../../../database/base-entity';
import { CurrencyEntity } from '../../../finance/currency.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToMany,
  ManyToOne,
} from 'typeorm';
import { SessionalTypeEntity } from './sessional-type.entity';
import { InstituteBranchesEntity } from '../../../institute-branch/institute-branch.entity';
import { OrderEntity } from '../../../orders/orders.entity';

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

  @ManyToMany(() => OrderEntity, (order) => order.oneTimeFees)
  orders: OrderEntity[];

  @ManyToOne(() => SessionalTypeEntity, (type) => type.sessionalFees, {
    nullable: true,
  })
  type: SessionalTypeEntity;
}
