import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { CategoryEntity } from 'src/category/category.entity';

@Entity('forms')
export class FormEntity extends BaseEntity {
  @Column()
  fullName: string;

  @Column()
  nationalityIso: string;

  @ManyToOne(() => CategoryEntity, { nullable: false }) // establish relation
  @JoinColumn()
  admissionType: CategoryEntity;

  @Column()
  phone: string;

  @Column({ type: 'boolean' })
  isPushedToCrm: boolean;
}
