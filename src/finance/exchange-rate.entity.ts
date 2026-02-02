import { BaseEntity } from '../database/base-entity';
import { Column, Entity, ManyToOne, Unique, UpdateDateColumn } from 'typeorm';
import { CurrencyEntity } from './currency.entity';

@Entity('currency_exchange_rates')
@Unique(['fromCurrency', 'toCurrency'])
export class CurrencyExchangeRateEntity extends BaseEntity {
  @ManyToOne(
    () => CurrencyEntity,
    (currency) => currency.currencyExchangeRatesFrom,
  )
  fromCurrency: CurrencyEntity;

  @ManyToOne(
    () => CurrencyEntity,
    (currency) => currency.currencyExchangeRatesTo,
  )
  toCurrency: CurrencyEntity;

  @Column('decimal', { precision: 10, scale: 6 })
  rate: number;
}
