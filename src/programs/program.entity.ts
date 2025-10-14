import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { ServiceEntity } from '../service/service.entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { UserEntity } from 'src/user/user.entity';

@Entity('programs')
@AIQueryable()
export class ProgramEntity extends BaseEntity {
  @Column()
  name: string;

  @Column()
  nameAr: string;

  @Column()
  description: string;

  @Column()
  descriptionAr: string;

  @Column({ default: true })
  visibility: boolean;

  @Column({ type: 'numeric' })
  durationInWeeks: number;

  @Column('decimal')
  price: number;

  @Column({ nullable: true })
  imgUrl: string;

  @ManyToOne(() => InstituteBranchesEntity)
  @JoinColumn()
  instituteBranch: InstituteBranchesEntity;

  @ManyToOne(() => ServiceEntity)
  @JoinColumn()
  service: ServiceEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;
}
