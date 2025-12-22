import { AccommodationEntity } from 'src/accommodation/accommodation.entity';
import { CourseEntity } from 'src/course/course.entity';
import { BaseEntity } from 'src/database/base-entity';
import { FavoriteEntity } from 'src/favorite/favorite.entity';
import { Column, Entity, ManyToOne, OneToMany, Unique } from 'typeorm';

@Entity('packages')
@Unique(['course', 'accommodation'])
export class PackageEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  nameAr?: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ nullable: true })
  descriptionAr?: string;

  @Column()
  imageUrl: string;

  @ManyToOne(() => CourseEntity, (course) => course.packages)
  course: CourseEntity;

  @ManyToOne(
    () => AccommodationEntity,
    (accommodation) => accommodation.packages,
  )
  accommodation: AccommodationEntity;

  @OneToMany(() => FavoriteEntity, (fav) => fav.package)
  favoritedBy: FavoriteEntity[];
}
