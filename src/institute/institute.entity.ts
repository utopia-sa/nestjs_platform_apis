import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from 'src/user/user.entity';
import { InstituteTypeEnum } from './institute-type.enum';
import { CountryEntity } from 'src/location/country.entity';
import { InstituteBranchesEntity } from '../institute-branch/institute-branch.entity';

@Entity('institutes')
export class InstituteEntity extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column()
  website: string;

  @Column()
  type: InstituteTypeEnum;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;

  @OneToMany(() => InstituteBranchesEntity, (branch) => branch.institute, {
    cascade: true,
  })
  branches: InstituteBranchesEntity[];

  @Column('text', { array: true })
  uniPhones: string[];
}
