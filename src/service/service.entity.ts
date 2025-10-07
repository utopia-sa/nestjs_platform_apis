import { CategoryEntity } from '../category/category.entity';
import { BaseEntity } from '../database/base-entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { UserEntity } from '../user/user.entity';
import { ApplicationEntity } from '../application/application.entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';

@Entity('services')
@AIQueryable()
export class ServiceEntity extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column({ unique: true })
  nameAr: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  descriptionAr: string;

  @Column()
  visibility: boolean;

  @ManyToOne(() => CategoryEntity, { nullable: false })
  @JoinColumn()
  category: CategoryEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;

  @OneToMany(() => ApplicationEntity, (application) => application.service)
  applications: ApplicationEntity[];
}
