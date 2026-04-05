import { Column, Entity, JoinTable, ManyToMany, ManyToOne, OneToOne, JoinColumn } from 'typeorm';
import { PackageEntity } from '../package/entities/package.entity';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from '../user/entities/user.entity';
import { CourseEntity } from '../course/course.entity';
import { CourseFeeEntity } from '../course/course-fee.entity';
import { AccommodationEntity } from '../accommodation/accommodation.entity';
import { AirportTransferFeeEntity } from '../institute-branch-fee/airport-transfer/air-port-fee.entity';
import { SessionalFeeEntity } from '../institute-branch-fee/sessional/entity/sessional-fee.entity';
import { OneTimeFeeEntity } from '../institute-branch-fee/oneTime/entity/one-time-fee.entity';
import { TravelInsuranceFeeEntity } from '../institute-branch-fee/travel-insurance/travel-insurance-fee.entity';
import { TravelInsuranceEntity } from '../institute-branch-fee/travel-insurance/travel-insurance.entity';
import { CurrencyEntity } from '../finance/currency.entity';
import { DiscountBranchEntity } from '../institute-branch-fee/discount/discount-branch.entity';
import { AccommodationUnderAgeFeeEntity } from '../accommodation/accommodation-under-age-fee.entity';
import { CurrencyExchangeRateEntity } from '../finance/exchange-rate.entity';
import { QuotationEntity } from '../quotations/quotation.entity';

@Entity('orders')
export class OrderEntity extends BaseEntity {
  @Column({ type: 'int', unique: true, generated: 'increment' })
  orderNumber: number;

  @Column()
  clientFullName: string;

  @Column({ nullable: true })
  clientEmail?: string;

  @Column()
  clientPhone: string;

  @ManyToOne(() => PackageEntity, { nullable: true })
  package?: PackageEntity;

  //START COURSE
  @ManyToOne(() => CourseEntity, { nullable: false })
  course: CourseEntity;

  @ManyToOne(() => CourseFeeEntity, { nullable: false })
  courseFee: CourseFeeEntity;

  // @Column({ nullable: false })
  // courseFeeAmount: number;
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  courseFeeAmount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  convertedCourseFeeAmount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  multipliedCourseFeeAmount: number;
  //END COURSE

  // //START duration
  // @ManyToOne(() => PackageDurationEntity, { nullable: false })
  // packageDuration: PackageDurationEntity;

  @Column({ nullable: false })
  durationNumberOfWeeks: number;
  //END duration

  //START ACCOMMODATION
  @ManyToOne(() => AccommodationEntity, { nullable: true })
  accommodation?: AccommodationEntity;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  accommodationFeeAmount?: number;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  convertedAccommodationFeeAmount?: number;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  multipliedAccommodationFeeAmount?: number;
  //END ACCOMMODATION

  //START Under Age ACCOMMODATION
  @ManyToOne(() => AccommodationUnderAgeFeeEntity, { nullable: true })
  underAgeAccommodation?: AccommodationUnderAgeFeeEntity;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  underAgeAccommodationFeeAmount?: number;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  convertedUnderAgeAccommodationFeeAmount?: number;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  multipliedUnderAgeAccommodationFeeAmount?: number;
  //END Under Age ACCOMMODATION

  //START airportFee
  @ManyToOne(() => AirportTransferFeeEntity, { nullable: true })
  airportFee?: AirportTransferFeeEntity;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  airportFeeAmount?: number;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  convertedAirportFeeAmount?: number;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  multipliedAirportFeeAmount?: number;
  //END airportFee

  //START travelInsuranceFee
  @ManyToOne(() => TravelInsuranceEntity, (ti) => ti.orders, { nullable: true })
  travelInsurance?: TravelInsuranceEntity;

  @ManyToOne(() => TravelInsuranceFeeEntity, { nullable: true })
  travelInsuranceFee?: TravelInsuranceFeeEntity;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  travelInsuranceFeeAmount?: number;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  convertedTravelInsuranceFeeAmount?: number;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  multipliedTravelInsuranceFeeAmount?: number;
  //END travelInsuranceFee

  //START sessionalFee
  // @ManyToOne(() => SessionalFeeEntity, { nullable: false })
  @ManyToMany(() => SessionalFeeEntity, (sessionalFee) => sessionalFee.orders)
  @JoinTable()
  sessionalFees?: SessionalFeeEntity[];

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  sessionalFeeAmount?: number;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  convertedSessionalFeeAmount?: number;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  multipliedSessionalFeeAmount?: number;
  //END sessionalFee

  //START one time fee
  @ManyToMany(() => OneTimeFeeEntity, (onetimeFee) => onetimeFee.orders)
  @JoinTable()
  oneTimeFees?: OneTimeFeeEntity[];

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  oneTimeFeesTotalAmount?: number;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  convertedOneTimeFeesTotalAmount?: number;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  multipliedOneTimeFeesTotalAmount?: number;
  //END one time fee

  // START DISCOUNT
  @ManyToOne(() => DiscountBranchEntity, { nullable: true })
  discount?: DiscountBranchEntity;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  instituteDiscountPercentage?: number;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  instituteDiscountAmount?: number;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  agentDiscountPercentage?: number;

  @Column({
    default: 0,
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  agentDiscountAmount?: number;
  // END DISCOUNT

  @Column({ default: false })
  isUser: boolean;

  @ManyToOne(() => UserEntity, { nullable: true })
  user: UserEntity;

  @Column({ nullable: false })
  age: number;

  @Column({ type: 'date', nullable: false })
  startingDate: Date;

  // @Column({ nullable: false })
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
    default: 0,
  })
  totalInBase: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
    default: 0,
  })
  totalConverted: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  totalPrice: number;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  fromCurrency: CurrencyEntity;

  @ManyToOne(() => CurrencyEntity, { nullable: false })
  toCurrency: CurrencyEntity;

  @ManyToOne(() => CurrencyExchangeRateEntity, { nullable: true })
  rate: CurrencyExchangeRateEntity;

  @OneToOne(() => QuotationEntity, (quotation) => quotation.order, { nullable: true })
  @JoinColumn()
  quotation?: QuotationEntity;
}
