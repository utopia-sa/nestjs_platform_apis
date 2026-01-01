import { BaseEntity } from 'src/database/base-entity';
import { Column, Entity, Index, OneToMany } from 'typeorm';
import { SessionalFeeEntity } from './sessional-fee.entity';

@Index('IDX_UNIQUE_SESSIONAL_TYPE', ['name'], {
  unique: true,
  where: '"deleted_date" IS NULL',
})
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
