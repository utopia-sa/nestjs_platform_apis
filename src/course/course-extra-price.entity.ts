import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { CourseEntity } from './course.entity';
import { CurrencyEntity } from 'src/finance/currency.entity';

@Entity('course_extra_prices')
export class courseExtraPriceEntity extends BaseEntity {
  @Column()
  title: string;

  @Column()
  titleAr: string;

  @Column()
  amount: number;

  @ManyToOne(() => CurrencyEntity, { eager: true })
  @JoinColumn()
  currency: CurrencyEntity;

  @ManyToOne(() => CourseEntity, (pkg) => pkg.extraPrices, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  course: CourseEntity;
}
