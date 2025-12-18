import { BaseEntity } from "src/database/base-entity";
import { PackageEntity } from "src/package/entities/package.entity";
import { UserEntity } from "src/user/user.entity";
import { Entity, ManyToOne, Unique } from "typeorm";

@Unique(['user', 'package'])
@Entity('favorites')
export class FavoriteEntity extends BaseEntity {
    @ManyToOne(() => UserEntity, (user) => user.favorites, { onDelete: 'CASCADE' })
    user: UserEntity;

    @ManyToOne(() => PackageEntity, (pkg) => pkg.favoritedBy, { onDelete: 'CASCADE' })
    package: PackageEntity;
}