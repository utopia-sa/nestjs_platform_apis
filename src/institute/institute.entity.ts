import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from 'src/user/user.entity';
import { InstituteTypeEnum } from './institute-type.enum';

@Entity('institutes')
export class InstituteEntity extends BaseEntity {
  @Column()
  name: string;

  @Column()
  website: string;

  @Column()
  type: InstituteTypeEnum;

  @Column()
  ownerName: string;

  @ManyToOne(() => UserEntity, { eager: true })
  @JoinColumn()
  owner: UserEntity;
}
