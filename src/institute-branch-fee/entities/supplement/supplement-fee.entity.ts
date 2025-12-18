import { Column, Entity, ManyToOne } from 'typeorm';

import { BaseEntity } from '../../../database/base-entity';
import { CurrencyEntity } from '../../../finance/currency.entity';
import { SupplementFeeTypeEntity } from './supplement-fee-types.entity';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';

@Entity('institute_branch_supplement_fees')
// @Unique(['course', 'type'])
export class SupplementFeeEntity extends BaseEntity {
  //
  @ManyToOne(() => SupplementFeeTypeEntity, { nullable: false })
  type: SupplementFeeTypeEntity;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ type: 'date' })
  startDate: Date;

  @Column({ type: 'date' })
  endDate: Date;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  @ManyToOne(() => InstituteBranchesEntity, {
    nullable: false,
  })
  instituteBranch: InstituteBranchesEntity;
}
