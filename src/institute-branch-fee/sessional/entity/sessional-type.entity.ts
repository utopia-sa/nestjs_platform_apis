import { BaseEntity } from "src/database/base-entity";
import { Column, Entity, Unique } from "typeorm";

@Unique(['name', 'nameAr'])
@Entity('ib_Sessional_Type_Entity')
export class SessionalTypeEntity extends BaseEntity {
    @Column()
    name: string;
    @Column()
    nameAr: string;

    @Column()
    description: string;

    @Column()
    descriptionAr: string;
}
