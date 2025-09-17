import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
import { UserEntity } from 'src/user/user.entity';
import { InstituteTypeEnum } from './institute-type.enum';

@Entity('institutes')
export class InstituteEntity extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column()
  website: string;

  @Column()
  type: InstituteTypeEnum;

  @Column()
  ownerName: string;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;

  @Column()
  country: string;

  @Column()
  city: string;

  @Column()
  phone: string;
}
