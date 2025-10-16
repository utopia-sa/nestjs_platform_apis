import { BaseEntity } from '../database/base-entity';
import { Column, Entity } from 'typeorm';

@Entity('durations')
export class DurationEntity extends BaseEntity {
  @Column()
  fromWeeks: number;

  @Column()
  toWeeks: number;
}
