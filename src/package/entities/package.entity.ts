import { AccommodationEntity } from 'src/accommodation/accommodation.entity';
import { CourseEntity } from 'src/course/course.entity';
import { BaseEntity } from 'src/database/base-entity';
import { FavoriteEntity } from 'src/favorite/favorite.entity';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { Column, Entity, ManyToOne, OneToMany, Unique } from 'typeorm';

@Entity('packages')
@Unique(['course', 'accommodation'])
export class PackageEntity extends BaseEntity {
  @Column()
  title: string;

  @Column()
  titleAr: string;

  @Column()
  description: string;

  @Column()
  descriptionAr: string;

  // @ManyToOne(() => InstituteBranchesEntity, (branch) => branch.packages)
  // branch: InstituteBranchesEntity;


  // one course and one accommodation
  // ex courseid 1 and 2 , accomedationid 1 and 2
  // unique tag for courseid and accommodation id

  @ManyToOne(() => CourseEntity, (course) => course.packages)
  course: CourseEntity;

  @ManyToOne(
    () => AccommodationEntity,
    (accommodation) => accommodation.packages,
  )
  accommodation: AccommodationEntity;

  @OneToMany(() => FavoriteEntity, fav => fav.package)
  favoritedBy: FavoriteEntity[];
}
