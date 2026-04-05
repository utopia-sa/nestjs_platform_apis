import {
  Entity,
  Column,
  ManyToOne,
  OneToMany,
  Index,
  JoinColumn,
  OneToOne,
} from 'typeorm';

import { BaseEntity } from '../../database/base-entity';
import { InstituteBranchesEntity } from '../../institute-branch/institute-branch.entity';
import { TravelInsuranceFeeEntity } from './travel-insurance-fee.entity';
import { OrderDetailEntity } from '../../orders/order-detail.entity';
import { QuotationDetailEntity } from '../../quotations/quotation-detail.entity';

@Entity('ib_travel_insurance')
@Index('IDX_UNIQUE_TRAVEL_INSURANCE', ['instituteBranch'], {
  unique: true,
  where: '"deleted_date" IS NULL',
})
export class TravelInsuranceEntity extends BaseEntity {
  @Column()
  description: string;

  @Column()
  descriptionAr: string;

  @Column({ default: true })
  visibility: boolean;

  @OneToMany(() => TravelInsuranceFeeEntity, (fee) => fee.travelInsurance, {
    cascade: true,
  })
  fees: TravelInsuranceFeeEntity[];

  // @ManyToOne(() => InstituteBranchesEntity, {
  //   nullable: false,
  // })
  // instituteBranch: InstituteBranchesEntity;

  @ManyToOne(
    () => InstituteBranchesEntity,
    (instituteBranch) => instituteBranch.travelInsurances,
  )
  instituteBranch: InstituteBranchesEntity;

  @OneToMany(() => OrderDetailEntity, (detail) => detail.travelInsurance)
  orderDetails: OrderDetailEntity[];

  @OneToMany(() => QuotationDetailEntity, (detail) => detail.travelInsurance)
  quotationDetails: QuotationDetailEntity[];
}
