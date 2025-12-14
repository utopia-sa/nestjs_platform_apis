import { Entity, Column, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from '../database/base-entity';

import { InstituteBranchesEntity } from '../institute-branch/institute-branch.entity';
import { AccommodationTypeEntity } from './sub-entities/accommodation-type.entity';
import { AccommodationRoomTypeEntity } from './sub-entities/accommodation-room-type.entity';
import { AccommodationBathroomTypeEntity } from './sub-entities/accommodation-bathroom-type.entity';
import { CurrencyEntity } from 'src/finance/currency.entity';
import { AccommodationDietTypeEntity } from './sub-entities/accommodation-diet-type.entity';
import { AccommodationFeeEntity } from './sub-entities/accommodation-fee.entity';

@Entity('accommodations')
export class AccommodationEntity extends BaseEntity {
  @Column()
  name: string;

  @Column()
  nameAr: string;

  @Column({ nullable: true, type: 'text' })
  description: string;

  @Column({ nullable: true, type: 'text' })
  descriptionAr: string;

  @Column({ nullable: false })
  pricePerWeek: number;

  @Column({ nullable: true, default: null })
  underAgeSupplement: number;

  @Column({ nullable: true, default: null })
  minimumAge: number;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  currency: CurrencyEntity;

  @ManyToOne(() => AccommodationTypeEntity, { nullable: false })
  accommodationType: AccommodationTypeEntity;

  @ManyToOne(() => AccommodationRoomTypeEntity, { nullable: false })
  roomType: AccommodationRoomTypeEntity;

  @ManyToOne(() => AccommodationBathroomTypeEntity, { nullable: false })
  bathroomType: AccommodationBathroomTypeEntity;

  @ManyToOne(() => AccommodationDietTypeEntity, { nullable: false })
  dietType: AccommodationDietTypeEntity;

  @ManyToOne(() => InstituteBranchesEntity, { nullable: false })
  instituteBranch: InstituteBranchesEntity;

  @OneToMany(() => AccommodationFeeEntity, (fee) => fee.accommodation, {
    cascade: true,
  })
  fees: AccommodationFeeEntity[];
}
