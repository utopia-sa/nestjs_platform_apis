import { CategoryEntity } from 'src/category/category.entity';
import { BaseEntity } from '../database/base-entity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { UserEntity } from 'src/user/user.entity';

@Entity('services')
export class ServiceEntity extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column({ nullable: true })
  description: string;

  @ManyToOne(() => CategoryEntity, { nullable: false })
  @JoinColumn()
  category: CategoryEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;
}
