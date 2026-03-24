import { CategoryEntity } from '../category/category.entity';
import { BaseEntity } from '../database/base-entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { UserEntity } from '../user/entities/user.entity';
import { ApplicationEntity } from '../application/application.entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';

@Entity('sub_categories')
@AIQueryable({ excludeColumns: ['owner'] })
export class SubCategoryEntity extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column({ unique: true })
  nameAr: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  descriptionAr: string;

  @Column({ default: true })
  visibility: boolean;

  @Column({ nullable: true })
  iconUrl: string;

  @ManyToOne(() => CategoryEntity, { nullable: false })
  @JoinColumn()
  category: CategoryEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;

  @OneToMany(() => ApplicationEntity, (application) => application.subCategory)
  applications: ApplicationEntity[];

  @Column({ type: 'varchar', length: 255, nullable: true })
  sortableKey: string;
}
