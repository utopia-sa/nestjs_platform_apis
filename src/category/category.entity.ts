import { ConsultationEntity } from '../consultation/consultation.entity';
import { BaseEntity } from '../database/base-entity';
import { SubCategoryEntity } from '../sub-category/sub-category.entity';
import { UserEntity } from '../user/entities/user.entity';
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
@AIQueryable({ excludeColumns: ['owner'] })
export class CategoryEntity extends BaseEntity {
  @Column() //eg Language Admission,Academic Admission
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

  @OneToMany(() => SubCategoryEntity, (subCategory) => subCategory.category)
  subCategories: SubCategoryEntity[];

  @OneToMany(() => ConsultationEntity, (consultation) => consultation.category)
  Consultations: ConsultationEntity[];
}
