import { Entity, BaseEntity, Column, ManyToOne, Unique } from "typeorm";
import { FeeTypeEntity } from "./fee-types.entity";
import { FeeTypeEnum } from "../enums/fee-type.enum";

@Unique(['name', 'feeType'])
@Entity('fee_names')
export class FeeNameEntity extends BaseEntity {
    @Column()
    name: string;

    @Column({ type: 'enum' })
    feeType: FeeTypeEnum;
}