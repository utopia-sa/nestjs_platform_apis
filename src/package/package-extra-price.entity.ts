import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { packageEntity } from './package.entity';
import { CurrencyEntity } from 'src/finance/currency.entity';

@Entity('package_extra_prices')
export class PackageExtraPriceEntity extends BaseEntity {
  @Column()
  title: string;

  @Column()
  titleAr: string;

  @Column()
  amount: number;

  @ManyToOne(() => CurrencyEntity, { eager: true })
  @JoinColumn()
  currency: CurrencyEntity;

  @ManyToOne(() => packageEntity, (pkg) => pkg.extraPrices, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  package: packageEntity;
}
