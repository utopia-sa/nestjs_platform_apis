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
import { OrderTravelInsDetailEntity } from '../../orders/entities/order-travel-ins-detail.entity';
import { QuotationTravelInsDetailEntity } from '../../quotations/entities/quotation-travel-ins-detail.entity';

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

  @OneToMany(() => OrderTravelInsDetailEntity, (detail) => detail.travelInsurance)
  orderDetails: OrderTravelInsDetailEntity[];

  @OneToMany(() => QuotationTravelInsDetailEntity, (detail) => detail.travelInsurance)
  quotationDetails: QuotationTravelInsDetailEntity[];
}
