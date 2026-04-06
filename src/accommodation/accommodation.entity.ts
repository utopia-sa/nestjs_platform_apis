import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
} from 'typeorm';

import { BaseEntity } from '../database/base-entity';
import { InstituteBranchesEntity } from '../institute-branch/institute-branch.entity';
import { AccommodationTypeEntity } from './sub-entities/accommodation-type.entity';
import { AccommodationRoomTypeEntity } from './sub-entities/accommodation-room-type.entity';
import { AccommodationBathroomTypeEntity } from './sub-entities/accommodation-bathroom-type.entity';
import { AccommodationDietTypeEntity } from './sub-entities/accommodation-diet-type.entity';
import { AccommodationFeeEntity } from './accommodation-fee.entity';
import { PackageEntity } from '../package/entities/package.entity';
import { AccommodationDepositFeeEntity } from './accommodation-refundable-deposite-fee.entity';
import { AccommodationUnderAgeFeeEntity } from './accommodation-under-age-fee.entity';
import { OrderAccommodationDetailEntity } from '../orders/entities/order-accommodation-detail.entity';
import { QuotationAccommodationDetailEntity } from '../quotations/entities/quotation-accommodation-detail.entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';

@Entity('accommodations')
// @Unique(['accommodationType', 'instituteBranch'])
@Index(
  'IDX_UNIQUE_ACCOMMODATION',
  [
    'accommodationType',
    'roomType',
    'bathroomType',
    'dietType',
    'instituteBranch',
  ],
  {
    unique: true,
    where: '"deleted_date" IS NULL',
  },
)
@AIQueryable()
export class AccommodationEntity extends BaseEntity {
  // @Column({ nullable: true, default: null })
  // underAgeSupplement: number;

  // @Column({ nullable: true, default: null })
  // minimumAge: number;

  @Column({ type: 'boolean', default: true })
  visibility: boolean;

  @ManyToOne(() => AccommodationTypeEntity, { nullable: false })
  accommodationType: AccommodationTypeEntity;

  @ManyToOne(() => AccommodationRoomTypeEntity, { nullable: false })
  roomType: AccommodationRoomTypeEntity;

  @ManyToOne(() => AccommodationBathroomTypeEntity, { nullable: false })
  bathroomType: AccommodationBathroomTypeEntity;

  @ManyToOne(() => AccommodationDietTypeEntity, { nullable: false })
  dietType: AccommodationDietTypeEntity;

  @OneToMany(() => AccommodationFeeEntity, (fee) => fee.accommodation, {
    cascade: true,
  })
  fees: AccommodationFeeEntity[];

  @OneToOne(() => AccommodationDepositFeeEntity, {
    nullable: true,
    cascade: true,
  })
  @JoinColumn()
  depositFee?: AccommodationDepositFeeEntity;

  @OneToOne(() => AccommodationUnderAgeFeeEntity, {
    nullable: true,
    cascade: true,
  })
  @JoinColumn()
  underAgeSupplementFee?: AccommodationUnderAgeFeeEntity;

  @ManyToOne(() => InstituteBranchesEntity, { nullable: false })
  instituteBranch: InstituteBranchesEntity;

  @OneToMany(() => PackageEntity, (packages) => packages.accommodation)
  packages: PackageEntity[];

  @OneToMany(() => OrderAccommodationDetailEntity, (detail) => detail.accommodation)
  orderDetails: OrderAccommodationDetailEntity[];

  @OneToMany(() => QuotationAccommodationDetailEntity, (detail) => detail.accommodation)
  quotationDetails: QuotationAccommodationDetailEntity[];
}
