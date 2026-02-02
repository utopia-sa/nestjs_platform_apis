import { SessionalFeeEntity } from './../institute-branch-fee/sessional/entity/sessional-fee.entity';
import { OneTimeFeeEntity } from 'src/institute-branch-fee/oneTime/entity/one-time-fee.entity';
import { BaseEntity } from '../database/base-entity';
import { Column, Entity, OneToMany } from 'typeorm';
import { CurrencyExchangeRateEntity } from './exchange-rate.entity';

@Entity('currencies')
export class CurrencyEntity extends BaseEntity {
  @Column()
  name: string;

  @Column()
  symbol: string;

  @Column({ default: false })
  isEnabled: boolean;

  @OneToMany(() => OneTimeFeeEntity, (oneTimeFee) => oneTimeFee.currency)
  oneTimeFee: OneTimeFeeEntity[];

  @OneToMany(() => SessionalFeeEntity, (sessionalFee) => sessionalFee.currency)
  sessionalFee: SessionalFeeEntity[];

  @OneToMany(
    () => CurrencyExchangeRateEntity,
    (currencyExchangeRate) => currencyExchangeRate.fromCurrency,
  )
  currencyExchangeRatesFrom: CurrencyExchangeRateEntity[];

  @OneToMany(
    () => CurrencyExchangeRateEntity,
    (currencyExchangeRate) => currencyExchangeRate.toCurrency,
  )
  currencyExchangeRatesTo: CurrencyExchangeRateEntity[];
}
