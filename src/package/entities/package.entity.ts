import { AccommodationEntity } from '../../accommodation/accommodation.entity';
import { CourseEntity } from '../../course/course.entity';
import { BaseEntity } from '../../database/base-entity';
import { FavoriteEntity } from '../../favorite/favorite.entity';
import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { TravelInsuranceFeeEntity } from '../../institute-branch-fee/travel-insurance/travel-insurance-fee.entity';
import { AirportTransferFeeEntity } from '../../institute-branch-fee/airport-transfer/air-port-fee.entity';
import { PackageDurationMapEntity } from './package-duration-map.entity';
import { CascadeSoftDelete } from '../../utils/typeorm/cascade-soft-delete.decorator';

@Entity('packages')
@CascadeSoftDelete('durationMaps', 'favoritedBy')
export class PackageEntity extends BaseEntity {
  @ManyToOne(() => CourseEntity, (course) => course.packages, {
    nullable: false,
  })
  course: CourseEntity;

  @OneToMany(() => PackageDurationMapEntity, (map) => map.package, {
    cascade: true,
  })
  durationMaps: PackageDurationMapEntity[];

  @ManyToOne(
    () => AccommodationEntity,
    (accommodation) => accommodation.packages,
    { nullable: true },
  )
  accommodation: AccommodationEntity;

  @ManyToOne(() => TravelInsuranceFeeEntity, { nullable: true })
  travelInsuranceFee: TravelInsuranceFeeEntity;

  @ManyToOne(() => AirportTransferFeeEntity, { nullable: true })
  airportFee: AirportTransferFeeEntity;

  @OneToMany(() => FavoriteEntity, (fav) => fav.package)
  favoritedBy: FavoriteEntity[];

  @Column({ default: true })
  visibility: boolean;
}
