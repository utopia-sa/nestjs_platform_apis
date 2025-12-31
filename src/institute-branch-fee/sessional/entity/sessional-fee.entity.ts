import { BaseEntity } from 'src/database/base-entity';
import { CurrencyEntity } from 'src/finance/currency.entity';
import { Column, CreateDateColumn, Entity, Index, ManyToOne } from 'typeorm';
import { SessionalTypeEntity } from './sessional-type.entity';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';

@Entity('ib_sessional_fee_Entity')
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

  @ManyToOne(() => SessionalTypeEntity, (type) => type.sessionalFees, {
    nullable: true,
  })
  type: SessionalTypeEntity;
}
