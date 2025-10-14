import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { ServiceEntity } from '../service/service.entity';
import { InstituteEntity } from '../institute/institute.entity';
import { AIQueryable } from '../utils/decorator/ai.decorator';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';

@Entity('programs')
@AIQueryable()
export class ProgramEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  nameAr: string;

  @Column('text', { nullable: true })
  description: string;

  @Column('text', { nullable: true })
  descriptionAr: string;

  @Column({ default: true })
  visibility: boolean;

  @Column({ type: 'numeric' })
  durationInWeeks: number;

  @Column('decimal')
  price: number;

  @Column('decimal')
  imgUrl: string;

  @ManyToOne(() => InstituteEntity, { nullable: false })
  @JoinColumn()
  institute: InstituteEntity;

  @ManyToOne(() => InstituteBranchesEntity, { nullable: false })
  @JoinColumn()
  branch: InstituteBranchesEntity;

  @ManyToOne(() => ServiceEntity, { nullable: false })
  @JoinColumn()
  service: ServiceEntity;
}
