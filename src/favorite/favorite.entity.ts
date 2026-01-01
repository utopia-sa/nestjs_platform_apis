import { BaseEntity } from 'src/database/base-entity';
import { PackageEntity } from 'src/package/entities/package.entity';
import { UserEntity } from 'src/user/user.entity';
import { Entity, Index, ManyToOne } from 'typeorm';

// @Unique(['user', 'package'])
@Index('IDX_UNIQUE_FAVORITES', ['user', 'package'], {
  unique: true,
  where: '"deleted_date" IS NULL',
})
@Entity('favorites')
export class FavoriteEntity extends BaseEntity {
  @ManyToOne(() => UserEntity, (user) => user.favorites, {
    onDelete: 'CASCADE',
  })
  user: UserEntity;

  @ManyToOne(() => PackageEntity, (pkg) => pkg.favoritedBy, {
    onDelete: 'CASCADE',
  })
  package: PackageEntity;
}
