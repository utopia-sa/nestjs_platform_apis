import { BaseEntity } from '../../../database/base-entity';
import { Column, Entity, Index } from 'typeorm';
import { OneTimeFeeTypeEnum } from '../one-time-type.enum';
// import { OneTimeFeeEntity } from './one-time-fee.entity';

// @Unique(['name'])
@Index('IDX_UNIQUE_ONE_TIME_FEE_TYPE', ['name'], {
  unique: true,
  where: '"deleted_date" IS NULL',
})
@Entity('ib_one_time_fee_type')
export class OneTimeFeeTypeEntity extends BaseEntity {
  @Column({ nullable: false })
  name: string;

  @Column({
    type: 'enum',
    enum: OneTimeFeeTypeEnum,
    unique: true,
  })
  code: OneTimeFeeTypeEnum;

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

  // @OneToMany(() => OneTimeFeeEntity, (oneTimeFee) => oneTimeFee.type)
  // oneTimeFee: OneTimeFeeEntity[];
}
