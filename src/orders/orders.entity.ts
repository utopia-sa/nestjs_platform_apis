import { Column, Entity, JoinTable, ManyToMany, ManyToOne } from 'typeorm';
import { PackageEntity } from '../package/entities/package.entity';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from 'src/user/user.entity';
import { CourseEntity } from 'src/course/course.entity';
import { CourseFeeEntity } from 'src/course/course-fee.entity';
import { AccommodationEntity } from 'src/accommodation/accommodation.entity';
import { AirportTransferFeeEntity } from 'src/institute-branch-fee/airport-transfer/air-port-fee.entity';
import { SessionalFeeEntity } from 'src/institute-branch-fee/sessional/entity/sessional-fee.entity';
import { OneTimeFeeEntity } from 'src/institute-branch-fee/oneTime/entity/one-time-fee.entity';
import { TravelInsuranceFeeEntity } from 'src/institute-branch-fee/travel-insurance/travel-insurance-fee.entity';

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

  @Column({ nullable: false })
  courseFeeAmount: number;

  @Column({ nullable: false })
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

  @Column({ default: 0 })
  accommodationFeeAmount?: number;
  @Column({ default: 0 })
  multipliedAccommodationFeeAmount?: number;
  //END ACCOMMODATION

  //START airportFee
  @ManyToOne(() => AirportTransferFeeEntity, { nullable: true })
  airportFee?: AirportTransferFeeEntity;

  @Column({ default: 0 })
  airportFeeAmount?: number;
  @Column({ default: 0 })
  multipliedAirportFeeAmount?: number;
  //END airportFee

  //START travelInsuranceFee
  @ManyToOne(() => TravelInsuranceFeeEntity, { nullable: true })
  travelInsuranceFee?: TravelInsuranceFeeEntity;

  @Column({ default: 0 })
  travelInsuranceFeeAmount?: number;
  @Column({ default: 0 })
  multipliedTravelInsuranceFeeAmount?: number;
  //END travelInsuranceFee

  //START sessionalFee
  // @ManyToOne(() => SessionalFeeEntity, { nullable: false })
  @ManyToMany(() => SessionalFeeEntity, (sessionalFee) => sessionalFee.orders)
  @JoinTable()
  sessionalFees?: SessionalFeeEntity[];

  @Column({ default: 0 })
  sessionalFeeAmount?: number;
  @Column({ default: 0 })
  multipliedSessionalFeeAmount?: number;
  //END sessionalFee

  //START one time fee
  @ManyToMany(() => OneTimeFeeEntity, (onetimeFee) => onetimeFee.orders)
  @JoinTable()
  oneTimeFees?: OneTimeFeeEntity[];

  @Column({ default: 0 })
  oneTimeFeesTotalAmount?: number;

  @Column({ default: 0 })
  multipliedOneTimeFeesTotalAmount?: number;
  //END one time fee

  @Column({ default: false })
  isUser: boolean;

  @ManyToOne(() => UserEntity, { nullable: true })
  user: UserEntity;

  @Column({ nullable: false })
  age: number;

  @Column({ type: 'date', nullable: false })
  startingDate: Date;

  @Column({ nullable: false })
  totalPrice: number;
}
