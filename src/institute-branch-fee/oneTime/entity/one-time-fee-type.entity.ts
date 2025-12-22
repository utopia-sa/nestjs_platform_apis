import { BaseEntity } from "src/database/base-entity";
import { Column, Entity, OneToMany, Unique } from "typeorm";
import { OneTimeFeeEntity } from "./one-time-fee.entity";

@Unique(['name', 'nameAr'])
@Entity('one-time-fee-type')
export class OneTimeFeeTypeEntity extends BaseEntity {
    @Column()
    name: string;

    @Column()
    nameAr: string;

    @Column()
    description: string;

    @Column()
    descriptionAr: string;

    // @OneToMany(() => OneTimeFeeEntity, (oneTimeFee) => oneTimeFee.type)
    // oneTimeFee: OneTimeFeeEntity[];
}