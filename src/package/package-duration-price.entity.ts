import {
  Column,
  Entity,
  ManyToOne,
  JoinColumn,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { PackageEntity } from './package.entity';
import { DurationEntity } from '../duration/durations.entity';
import { CurrencyEntity } from 'src/finance/currency.entity';

@Entity('package_duration_price')
export class PackageDurationPriceEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => PackageEntity, (pkg) => pkg.durationPrices, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  package: PackageEntity;

  @ManyToOne(() => DurationEntity, { eager: true })
  @JoinColumn()
  duration: DurationEntity;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @ManyToOne(() => CurrencyEntity, { eager: true })
  @JoinColumn()
  currency: CurrencyEntity;
}
