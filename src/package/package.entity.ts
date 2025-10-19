import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { ServiceEntity } from '../service/service.entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { UserEntity } from 'src/user/user.entity';
import { PackageDurationPriceEntity } from './package-duration-price.entity';
import { CurrencyEntity } from 'src/finance/currency.entity';

@Entity('packages')
@AIQueryable()
export class packageEntity extends BaseEntity {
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

  @Column({ default: true })
  visibility: boolean;

  @OneToMany(
    () => PackageDurationPriceEntity,
    (durationPrice) => durationPrice.package,
    { cascade: true },
  )
  durationPrices: PackageDurationPriceEntity[];

  @Column({ nullable: true })
  imgUrl: string;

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
