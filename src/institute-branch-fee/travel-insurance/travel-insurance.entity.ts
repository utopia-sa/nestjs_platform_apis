import {
  Entity,
  Column,
  // ManyToOne,
  OneToMany,
  Index,
  JoinColumn,
  OneToOne,
} from 'typeorm';

import { BaseEntity } from '../../database/base-entity';
import { InstituteBranchesEntity } from '../../institute-branch/institute-branch.entity';
import { TravelInsuranceFeeEntity } from './travel-insurance-fee.entity';
import { OrderEntity } from 'src/orders/orders.entity';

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

  @OneToOne(
    () => InstituteBranchesEntity,
    (instituteBranch) => instituteBranch.travelInsurance,
  )
  @JoinColumn()
  instituteBranch: InstituteBranchesEntity;

  @OneToMany(() => OrderEntity, (order) => order.course)
  orders: OrderEntity[];
}
