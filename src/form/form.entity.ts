import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../database/base-entity';
@Entity('forms')
export class FormEntity extends BaseEntity {
  @Column()
  fullName: string;

  @Column()
  phone: string;

  @Column({ type: 'boolean' })
  isPushedToCrm: boolean;
}
