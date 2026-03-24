import { BaseEntity } from '../database/base-entity';
import { PackageEntity } from '../package/entities/package.entity';
import { UserEntity } from '../user/entities/user.entity';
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
