import { BaseEntity } from "src/database/base-entity";
import { Column, Entity, ManyToOne, Unique } from "typeorm";
import { OneTimeFeeTypeEntity } from "./one-time-fee-type.entity";
import { CurrencyEntity } from "src/finance/currency.entity";
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';


@Entity('one-time-fees')
export class OneTimeFeeEntity extends BaseEntity {
    @Column({ type: 'decimal', precision: 10, scale: 2 })
    amount: number;

    @ManyToOne(() => OneTimeFeeTypeEntity, { nullable: false })
    type: OneTimeFeeEntity;

    @ManyToOne(() => CurrencyEntity, { nullable: false })
    currency: CurrencyEntity;

    @ManyToOne(() => InstituteBranchesEntity, { nullable: false })
    instituteBranch: InstituteBranchesEntity;

}