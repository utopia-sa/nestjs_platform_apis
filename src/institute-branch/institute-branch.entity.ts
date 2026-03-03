import { SessionalFeeEntity } from './../institute-branch-fee/sessional/entity/sessional-fee.entity';
import { Entity, Column, ManyToOne, OneToMany, OneToOne } from 'typeorm';
import { InstituteEntity } from '../institute/institute.entity';
import { BaseEntity } from '../database/base-entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';
import { CityEntity } from '../location/entitites/city.entity';
import { OneTimeFeeEntity } from 'src/institute-branch-fee/oneTime/entity/one-time-fee.entity';
import { InstituteBranchVideosEntity } from './sub-entities/institute-branch-video.entity';
// import { InstituteBranchImagesEntity } from './sub-entities/institute-branch-image.entity';
import { AssetEntity } from 'src/upload-assets/assets.entity';
import { CourseEntity } from 'src/course/course.entity';
import { CascadeSoftDelete } from 'src/utils/typeorm/cascade-soft-delete.decorator';
import { DiscountBranchEntity } from 'src/institute-branch-fee/discount/discount-branch.entity';
import { AccommodationEntity } from 'src/accommodation/accommodation.entity';
import { TravelInsuranceEntity } from 'src/institute-branch-fee/travel-insurance/travel-insurance.entity';
import { AirportTransferFeeEntity } from 'src/institute-branch-fee/airport-transfer/air-port-fee.entity';

// import { OneTimeFeeEntity } from 'src/institute-branch-fee/entities/one-time-fee/one-time-fee.entity';
// import { SupplementFeeEntity } from 'src/institute-branch-fee/entities/supplement/supplement-fee.entity';

@Entity('institute_branches')
@AIQueryable({ excludeColumns: ['emails', 'phone'] })
@CascadeSoftDelete('courses', 'oneTimeFees', 'sessionalFee', 'videos', 'assets')
export class InstituteBranchesEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  nameAr: string;

  @Column({ nullable: true })
  brief: string;

  @Column({ nullable: true })
  briefAr: string;

  @Column({ nullable: true })
  website: string;

  @Column('text', { array: true, nullable: true })
  emails: string[];

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  christmasWeekCount: number;

  @Column({ default: true })
  visibility: boolean;

  @ManyToOne(() => CityEntity, { nullable: false })
  city: CityEntity;

  @ManyToOne(() => InstituteEntity, (institute) => institute.branches, {
    nullable: false,
    // cascade: true,
  })
  institute: InstituteEntity;

  @OneToMany(() => CourseEntity, (course) => course.instituteBranch, {
    cascade: true,
  })
  courses: CourseEntity[];

  @OneToMany(
    () => AccommodationEntity,
    (accommodation) => accommodation.instituteBranch,
  )
  accommodations: AccommodationEntity[];

  @OneToMany(() => OneTimeFeeEntity, (oneTimeFee) => oneTimeFee.instituteBranch)
  oneTimeFees: OneTimeFeeEntity[];

  @OneToMany(
    () => SessionalFeeEntity,
    (sessionalFee) => sessionalFee.instituteBranch,
  )
  sessionalFee: SessionalFeeEntity[];

  @OneToMany(
    () => InstituteBranchVideosEntity,
    (media) => media.instituteBranch,
    { cascade: true },
  )
  videos: InstituteBranchVideosEntity[];

  @OneToMany(() => AssetEntity, (asset) => asset.instituteBranch, {
    cascade: true,
  })
  assets: AssetEntity[];

  @OneToMany(() => DiscountBranchEntity, (discount) => discount.instituteBranch)
  discounts: DiscountBranchEntity[];

  // @OneToMany(
  //   () => TravelInsuranceEntity,
  //   (travelInsurance) => travelInsurance.instituteBranch,
  // )
  // travelInsurances: TravelInsuranceEntity[];

  @OneToMany(
    () => TravelInsuranceEntity,
    (travelInsurance) => travelInsurance.instituteBranch,
    { cascade: true },
  )
  // @JoinColumn()
  travelInsurances: TravelInsuranceEntity[];

  @OneToMany(
    () => AirportTransferFeeEntity,
    (airport) => airport.instituteBranch,
  )
  airportFees: AirportTransferFeeEntity[];
}
