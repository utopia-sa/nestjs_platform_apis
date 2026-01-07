import { BaseEntity, Column, Entity, ManyToOne, OneToOne } from "typeorm";
import { CategoryEntity } from "src/category/category.entity";

@Entity('consultation')
export class ConsultationEntity extends BaseEntity {

    @Column({ nullable: false })
    fullName: string;

    @Column({ nullable: false })
    phoneNumber: string;

    @ManyToOne(() => CategoryEntity, (cat) => cat.Consultations)
    category: CategoryEntity;

    @Column({ default: true })
    visibility: boolean;
}