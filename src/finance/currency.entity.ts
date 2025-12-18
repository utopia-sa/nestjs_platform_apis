import { BaseEntity } from '../database/base-entity';
import { Column, Entity } from 'typeorm';

@Entity('currencies')
export class CurrencyEntity extends BaseEntity {
  @Column()
  name: string;

  @Column()
  symbol: string;

  @Column({ default: false })
  isEnabled: boolean;
}
