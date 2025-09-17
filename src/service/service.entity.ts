import { CategoryEntity } from 'src/category/category.entity';
import { BaseEntity } from '../database/base-entity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { UserEntity } from 'src/user/user.entity';

@Entity('services')
export class ServiceEntity extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column({ unique: true })
  nameAr: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  descriptionAr: string;

  @ManyToOne(() => CategoryEntity, { nullable: false })
  @JoinColumn()
  category: CategoryEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;
}
