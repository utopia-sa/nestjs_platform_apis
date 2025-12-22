import { SessionalFeeEntity } from './../institute-branch-fee/sessional/entity/sessional-fee.entity';
import { OneTimeFeeEntity } from 'src/institute-branch-fee/oneTime/entity/one-time-fee.entity';
import { BaseEntity } from '../database/base-entity';
import { Column, Entity, OneToMany } from 'typeorm';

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

  @OneToMany(() => SessionalFeeEntity, (sessionalFee) => sessionalFee.currencyId)
  sessionalFee: SessionalFeeEntity[];

}
