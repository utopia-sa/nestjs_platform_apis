
import { BaseEntity } from "src/database/base-entity";
import { Column, Entity } from "typeorm";
import { FeeTypeEnum } from "../enums/fee-type.enum";

@Entity('registeration-fee')
export class RegistrationFeeEntity extends BaseEntity {
    @Column({ type: 'enum' })
    feeType: FeeTypeEnum.ONE_TIME_FEE;

    @Column()
    amount: number;
}