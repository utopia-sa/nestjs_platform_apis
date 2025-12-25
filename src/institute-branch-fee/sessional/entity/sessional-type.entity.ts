import { BaseEntity } from 'src/database/base-entity';
import { Column, Entity, OneToMany, Unique } from 'typeorm';
import { SessionalFeeEntity } from './sessional-fee.entity';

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

  @OneToMany(() => SessionalFeeEntity, (fee) => fee.type)
  sessionalFees: SessionalFeeEntity[];
}
