import { BaseEntity } from 'src/database/base-entity';
import { Column, Entity, ManyToMany, ManyToOne } from 'typeorm';
import { OneTimeFeeTypeEntity } from './one-time-fee-type.entity';
import { CurrencyEntity } from 'src/finance/currency.entity';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { OrderEntity } from 'src/orders/orders.entity';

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

  @ManyToMany(() => OrderEntity, (order) => order.oneTimeFees)
  orders: OrderEntity[];
}
