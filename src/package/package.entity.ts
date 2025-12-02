import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { ServiceEntity } from '../service/service.entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { UserEntity } from 'src/user/user.entity';
import { PackageDurationPriceEntity } from './package-duration-price.entity';
import { CurrencyEntity } from 'src/finance/currency.entity';
import { PackageExtraPriceEntity } from './package-extra-price.entity';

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

  @Column({ nullable: true })
  accommodationFee: number;

  // @ManyToOne(() => CurrencyEntity, { eager: true, nullable: true })
  // @JoinColumn()
  // accommodationFeeCurrency: CurrencyEntity;

  @Column({ default: true })
  visibility: boolean;

  @Column({ nullable: true })
  imgUrl: string;

  @OneToMany(
    () => PackageDurationPriceEntity,
    (durationPrice) => durationPrice.package,
    { cascade: true },
  )
  durationPrices: PackageDurationPriceEntity[];

  @OneToMany(
    () => PackageExtraPriceEntity,
    (extraPrice) => extraPrice.package,
    { cascade: true },
  )
  extraPrices: PackageExtraPriceEntity[];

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
