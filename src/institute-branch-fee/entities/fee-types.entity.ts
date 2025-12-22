import { BaseEntity } from "src/database/base-entity";
import { Column, Entity, OneToMany, Unique } from "typeorm";
import { FeeTypeEnum } from "../enums/fee-type.enum";
import { FeeNameEntity } from "./fee-name.entity";

@Unique(['names', 'type'])
@Entity('fee_types')
export class FeeTypeEntity extends BaseEntity {
    @Column({ type: 'enum', enum: FeeTypeEnum })
    type: FeeTypeEnum;

    @Column()
    description: string;

    @Column()
    descriptionAr: string;

    @OneToMany(() => FeeNameEntity, (name) => name.feeType)
    names: FeeNameEntity[];
}