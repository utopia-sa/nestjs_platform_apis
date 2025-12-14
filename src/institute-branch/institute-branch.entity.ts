import { Entity, Column, ManyToOne } from 'typeorm';
import { InstituteEntity } from '../institute/institute.entity';
import { BaseEntity } from '../database/base-entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';
import { CityEntity } from '../location/city.entity';

@Entity('institute_branches')
@AIQueryable()
export class InstituteBranchesEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  nameAr: string;

  @Column({ nullable: true })
  website: string;

  @Column('text', { array: true, nullable: true })
  emails: string[];

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  christmasWeekCount: number;

  @Column({ default: true })
  visibility: boolean;

  @ManyToOne(() => CityEntity)
  city: CityEntity;

  @ManyToOne(() => InstituteEntity, (institute) => institute.branches, {
    nullable: false,
  })
  institute: InstituteEntity;
}
