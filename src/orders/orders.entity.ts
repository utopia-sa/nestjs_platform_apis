import { Column, Entity, ManyToOne } from 'typeorm';
import { PackageEntity } from '../package/entities/package.entity';
import { PackageBuilderEntity } from '../package-builder/package-builder.entity';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from 'src/user/user.entity';

@Entity('orders')
export class OrderEntity extends BaseEntity {
  @ManyToOne(() => PackageEntity, { nullable: true })
  package?: PackageEntity;

  @ManyToOne(() => PackageBuilderEntity, {
    nullable: true,
    cascade: true,
  })
  packageBuilder?: PackageBuilderEntity;

  @ManyToOne(() => UserEntity, { nullable: false })
  user: UserEntity;

  @Column()
  totalPrice: number;
}
