import { AccommodationEntity } from 'src/accommodation/accommodation.entity';
import { CourseEntity } from 'src/course/course.entity';
import { BaseEntity } from 'src/database/base-entity';
import { FavoriteEntity } from 'src/favorite/favorite.entity';
import { Entity, Index, ManyToOne, OneToMany } from 'typeorm';
import { TravelInsuranceFeeEntity } from 'src/institute-branch-fee/travel-insurance/travel-insurance-fee.entity';
import { AirportTransferFeeEntity } from 'src/institute-branch-fee/airport-transfer/air-port-fee.entity';
import { PackageDurationMapEntity } from './package-duration-map.entity';

@Entity('packages')
// @Unique(['course', 'accommodation'])
@Index('IDX_UNIQUE_PACKAGE', ['course', 'accommodation'], {
  unique: true,
  where: '"deleted_date" IS NULL',
})
export class PackageEntity extends BaseEntity {
  // @Column({ nullable: false })
  // name: string;

  // @Column({ nullable: true })
  // nameAr?: string;

  // @Column({ nullable: true })
  // description?: string;

  // @Column({ nullable: true })
  // descriptionAr?: string;

  // @Column({ nullable: true })
  // imageUrl: string;

  @ManyToOne(() => CourseEntity, (course) => course.packages, {
    nullable: false,
  })
  course: CourseEntity;

  // @OneToMany(() => PackageCourseFeeEntity, (pcf) => pcf.package, {
  //   cascade: true,
  //   nullable: false,
  // })
  // packageCourseFees: PackageCourseFeeEntity[];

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
}
