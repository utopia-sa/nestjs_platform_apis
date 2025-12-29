import { Entity, ManyToOne } from 'typeorm';
import { CourseEntity } from '../course/course.entity';
import { AccommodationEntity } from '../accommodation/accommodation.entity';
import { TravelInsuranceFeeEntity } from '../institute-branch-fee/travel-insurance/travel-insurance-fee.entity';
import { AirportTransferFeeEntity } from '../institute-branch-fee/airport-transfer/air-port-fee.entity';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from '../user/user.entity';

@Entity('package_builders')
export class PackageBuilderEntity extends BaseEntity {
  @ManyToOne(() => CourseEntity, { nullable: false })
  course: CourseEntity;

  @ManyToOne(() => UserEntity, { nullable: false })
  user?: UserEntity;

  @ManyToOne(() => AccommodationEntity, { nullable: true })
  accommodation?: AccommodationEntity;

  @ManyToOne(() => TravelInsuranceFeeEntity, { nullable: true })
  travelInsuranceFee?: TravelInsuranceFeeEntity;

  @ManyToOne(() => AirportTransferFeeEntity, { nullable: true })
  airportFee?: AirportTransferFeeEntity;
}
