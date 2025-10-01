import { BaseEntity } from '../database/base-entity';
import { ServiceEntity } from '../service/service.entity';
import { UserEntity } from '../user/user.entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';

@Entity('category')
@Index('IDX_UNIQUE_CATEGORY_NAME', ['name'], {
  unique: true,
  where: '"deleted_date" IS NULL',
})
@AIQueryable()
export class CategoryEntity extends BaseEntity {
  @Column()
  name: string;

  @Column()
  nameAr: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  descriptionAr: string;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;

  @OneToMany(() => ServiceEntity, (service) => service.category)
  services: ServiceEntity[];
}
