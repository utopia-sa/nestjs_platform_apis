import { Column, Entity, ManyToOne } from 'typeorm';

import { BaseEntity } from '../../../database/base-entity';
import { CurrencyEntity } from '../../../finance/currency.entity';

import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { OneTimeFeeTypeEntity } from './one-time-fee-types.entity';
// import { InstituteBranchFixedFeeTypeEntity } from './branch-one-time-fee-types.entity';

@Entity('institute_branch_one_time_fees')
// @Unique(['course', 'type'])
export class OneTimeFeeEntity extends BaseEntity {
  @ManyToOne(() => OneTimeFeeTypeEntity, { nullable: false })
  type: OneTimeFeeTypeEntity;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  @ManyToOne(() => InstituteBranchesEntity, {
    nullable: false,
  })
  instituteBranch: InstituteBranchesEntity;
}
