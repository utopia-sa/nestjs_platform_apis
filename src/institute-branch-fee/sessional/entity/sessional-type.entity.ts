import { BaseEntity } from '../../../database/base-entity';
import { Column, Entity, Index, OneToMany } from 'typeorm';
import { SessionalFeeEntity } from './sessional-fee.entity';

@Index('IDX_UNIQUE_SESSIONAL_TYPE', ['name'], {
  unique: true,
  where: '"deleted_date" IS NULL',
})
@Entity('ib_Sessional_Type')
export class SessionalTypeEntity extends BaseEntity {
  @Column()
  name: string;
  @Column()
  nameAr: string;

  @Column()
  description: string;

  @Column()
  descriptionAr: string;

  @Column({ nullable: true })
  inPackageDescription: string;

  @Column({ nullable: true })
  inPackageDescriptionAr: string;

  @Column({ nullable: true })
  inPackageIcon: string;

  @OneToMany(() => SessionalFeeEntity, (fee) => fee.type)
  sessionalFees: SessionalFeeEntity[];
}
