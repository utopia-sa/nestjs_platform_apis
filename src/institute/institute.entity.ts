import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from '../user/user.entity';
import { InstituteTypeEnum } from './institute-type.enum';
import { InstituteBranchesEntity } from '../institute-branch/institute-branch.entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';

@Entity('institutes')
@AIQueryable()
export class InstituteEntity extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column({ nullable: true })
  nameAr: string;

  @Column()
  website: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  logoUrl: string;

  @Column()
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
    eager: true,
  })
  branches: InstituteBranchesEntity[];
}
