import { BaseEntity } from 'src/database/base-entity';
import { ServiceEntity } from 'src/service/service.entity';
import { UserEntity } from 'src/user/user.entity';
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
