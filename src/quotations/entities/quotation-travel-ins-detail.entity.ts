import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';
import { QuotationEntity } from '../quotation.entity';
import { TravelInsuranceEntity } from '../../institute-branch-fee/travel-insurance/travel-insurance.entity';
import { TravelInsuranceFeeEntity } from '../../institute-branch-fee/travel-insurance/travel-insurance-fee.entity';
import { MoneyDetail } from '../../finance/money-detail.embedded';

@Entity('quotation_travel_ins_details')
export class QuotationTravelInsDetailEntity extends BaseEntity {
  @ManyToOne(() => QuotationEntity, (q) => q.travelInsDetail, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'quotationId' })
  quotation: QuotationEntity;

  @ManyToOne(() => TravelInsuranceEntity, { nullable: false })
  travelInsurance: TravelInsuranceEntity;

  @ManyToOne(() => TravelInsuranceFeeEntity, { nullable: true })
  travelInsuranceFee?: TravelInsuranceFeeEntity;

  @Column({ default: 1, comment: 'Number of weeks' })
  quantity: number;

  @Column(() => MoneyDetail, { prefix: 'price_' })
  price: MoneyDetail;
}
