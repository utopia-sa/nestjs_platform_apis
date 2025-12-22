import { Entity, Column, ManyToOne, OneToMany } from 'typeorm';

import { BaseEntity } from '../../database/base-entity';
import { InstituteBranchesEntity } from '../../institute-branch/institute-branch.entity';
import { TravelInsuranceFeeEntity } from './travel-insurance-fee.entity';

@Entity('ib_travel_insurance')
export class TravelInsuranceEntity extends BaseEntity {
  @Column()
  description: string;

  @Column()
  descriptionAr: string;

  @OneToMany(() => TravelInsuranceFeeEntity, (fee) => fee.travelInsurance, {
    cascade: true,
  })
  fees: TravelInsuranceFeeEntity[];

  @ManyToOne(() => InstituteBranchesEntity, {
    nullable: false,
  })
  instituteBranch: InstituteBranchesEntity;
}
