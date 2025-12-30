import { Entity, Column, ManyToOne } from 'typeorm';

import { BaseEntity } from '../../database/base-entity';
import { CurrencyEntity } from '../../finance/currency.entity';
import { TravelInsuranceEntity } from './travel-insurance.entity';

@Entity('ib_travel_insurance_fees')
export class TravelInsuranceFeeEntity extends BaseEntity {
  @Column({ nullable: false })
  fromWeeks: number;

  @Column({ nullable: false })
  toWeeks: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ default: true })
  visibility: boolean;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  // @Column()
  // isCalcPerWeek: boolean;

  @ManyToOne(() => TravelInsuranceEntity, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  travelInsurance: TravelInsuranceEntity;
}
