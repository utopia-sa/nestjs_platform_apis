import { BaseEntity } from 'src/database/base-entity';
import { ServiceEntity } from 'src/service/service.entity';
import { UserEntity } from 'src/user/user.entity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { StatusEnum } from './status.enum';

@Entity('applications')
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
