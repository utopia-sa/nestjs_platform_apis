import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { ServiceEntity } from '../service/service.entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { UserEntity } from 'src/user/user.entity';

import { CurrencyEntity } from 'src/finance/currency.entity';
import { CourseDurationPriceEntity } from './course-duration-price.entity';
import { courseExtraPriceEntity } from './course-extra-price.entity';

@Entity('courses')
@AIQueryable()
export class CourseEntity extends BaseEntity {
  @Column()
  name: string;

  @Column()
  nameAr: string;

  @Column()
  description: string;

  @Column()
  descriptionAr: string;

  @Column({ nullable: true })
  price: number;

  @ManyToOne(() => CurrencyEntity, { eager: true })
  @JoinColumn()
  currency: CurrencyEntity;

  @Column({ nullable: true })
  accommodationFee: number;

  @Column({ default: true })
  visibility: boolean;

  @Column({ nullable: true })
  imgUrl: string;

  @OneToMany(
    () => CourseDurationPriceEntity,
    (durationPrice) => durationPrice.course,
    { cascade: true },
  )
  durationPrices: CourseDurationPriceEntity[];

  @OneToMany(() => courseExtraPriceEntity, (extraPrice) => extraPrice.course, {
    cascade: true,
  })
  extraPrices: courseExtraPriceEntity[];

  @ManyToOne(() => InstituteBranchesEntity)
  @JoinColumn()
  instituteBranch: InstituteBranchesEntity;

  @ManyToOne(() => ServiceEntity)
  @JoinColumn()
  service: ServiceEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;
}
