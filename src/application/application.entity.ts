import { BaseEntity } from '../database/base-entity';
import { ServiceEntity } from '../service/service.entity';
import { UserEntity } from '../user/user.entity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { StatusEnum } from './status.enum';
import { AIQueryable } from '../utils/decorator/ai.decorator';

@Entity('applications')
@AIQueryable()
export class ApplicationEntity extends BaseEntity {
  @Column()
  userLegalName: string;

  @Column()
  userEmail: string;

  @Column()
  userPhone: string;

  @Column()
  age: number;

  @Column()
  nationality: string;

  @Column()
  destinationCountry: string;

  @Column()
  destinationCity: string;

  @Column()
  courseDuration: string;

  @ManyToOne(() => ServiceEntity, { nullable: false })
  @JoinColumn()
  service: ServiceEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;

  @Column({
    type: 'enum',
    enum: StatusEnum,
    default: StatusEnum.PENDING,
  })
  status: StatusEnum;
}
//
