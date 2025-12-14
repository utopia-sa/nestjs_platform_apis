import {
  Column,
  Entity,
  ManyToOne,
  JoinColumn,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { CourseEntity } from './course.entity';
import { DurationEntity } from '../duration/durations.entity';
import { CurrencyEntity } from 'src/finance/currency.entity';

@Entity('course_duration_price')
export class CourseDurationPriceEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => CourseEntity, (pkg) => pkg.durationPrices, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  course: CourseEntity;

  @ManyToOne(() => DurationEntity, { eager: true })
  @JoinColumn()
  duration: DurationEntity;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @ManyToOne(() => CurrencyEntity, { eager: true })
  @JoinColumn()
  currency: CurrencyEntity;
}
