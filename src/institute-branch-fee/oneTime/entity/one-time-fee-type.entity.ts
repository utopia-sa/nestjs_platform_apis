import { BaseEntity } from 'src/database/base-entity';
import { Column, Entity, Unique } from 'typeorm';
// import { OneTimeFeeEntity } from './one-time-fee.entity';

@Unique(['name'])
@Entity('ib_one_time_fee_type')
export class OneTimeFeeTypeEntity extends BaseEntity {
  @Column({ nullable: false })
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
