import { BaseEntity } from '../../database/base-entity';
import { Column, Entity, ManyToOne } from 'typeorm';

import { InstituteBranchesEntity } from '../../institute-branch/institute-branch.entity';

@Entity('ib_discount')
export class DiscountBranchEntity extends BaseEntity {
  @Column({ nullable: false })
  percentage: number;

  @Column({ nullable: false })
  startDate: Date;

  @Column({ nullable: false })
  endDate: Date;

  @Column({ default: true })
  visibility: boolean;

  @ManyToOne(() => InstituteBranchesEntity, {
    nullable: false,
  })
  instituteBranch: InstituteBranchesEntity;
}
