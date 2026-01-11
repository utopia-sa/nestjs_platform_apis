import { Column, Entity, ManyToOne } from 'typeorm';
import { CourseEntity } from '../course/course.entity';
import { AccommodationEntity } from '../accommodation/accommodation.entity';
import { TravelInsuranceFeeEntity } from '../institute-branch-fee/travel-insurance/travel-insurance-fee.entity';
import { AirportTransferFeeEntity } from '../institute-branch-fee/airport-transfer/air-port-fee.entity';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from '../user/user.entity';
import { PackageDurationEntity } from 'src/package/entities/package-duration.entity';
import { CourseFeeEntity } from 'src/course/course-fee.entity';

@Entity('package_builders')
export class PackageBuilderEntity extends BaseEntity {
  @ManyToOne(() => CourseEntity, { nullable: false })
  course: CourseEntity;

  @ManyToOne(() => CourseFeeEntity, { nullable: false })
  courseFee: CourseFeeEntity;

  @Column()
  courseFeeAmount: number;
  //

  @ManyToOne(() => PackageDurationEntity, { nullable: false })
  duration: PackageDurationEntity;

  @Column()
  durationNumberOfWeeks: number;

  //
  @ManyToOne(() => AccommodationEntity, { nullable: true })
  accommodation?: AccommodationEntity;

  @Column()
  accommodationFeeAmount: number;
  //

  //
  @ManyToOne(() => TravelInsuranceFeeEntity, { nullable: true })
  travelInsuranceFee?: TravelInsuranceFeeEntity;

  @Column()
  travelInsuranceFeeAmount: number;
  //

  @ManyToOne(() => AirportTransferFeeEntity, { nullable: true })
  airportFee?: AirportTransferFeeEntity;

  @Column()
  airportFeeAmount: number;

  //
  @ManyToOne(() => UserEntity, { nullable: false })
  user?: UserEntity;
}
