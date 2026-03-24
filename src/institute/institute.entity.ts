import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from '../user/entities/user.entity';
import { InstituteTypeEnum } from './institute-type.enum';
import { InstituteBranchesEntity } from '../institute-branch/institute-branch.entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';

@Entity('institutes')
@AIQueryable({ excludeColumns: ['owner', 'email', 'uniPhone'] })
@Index('IDX_UNIQUE_INSTITUTE_NAME', ['name'], {
  unique: true,
  where: '"deleted_date" IS NULL',
})
export class InstituteEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  nameAr: string;

  @Column()
  website: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  logoUrl: string;

  @Column({ default: true })
  visibility: boolean;

  @Column()
  type: InstituteTypeEnum;

  @Column({ nullable: false })
  uniPhone: string;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;

  @OneToMany(() => InstituteBranchesEntity, (branch) => branch.institute, {
    cascade: ['insert', 'update'],
  })
  branches: InstituteBranchesEntity[];
}
