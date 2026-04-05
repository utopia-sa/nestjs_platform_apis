import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../database/base-entity';

@Entity('package_duration')
export class PackageDurationEntity extends BaseEntity {
  @Column({ nullable: false })
  name: string;

  @Column({ nullable: true })
  nameAr: string;

  @Column({ nullable: false })
  fromWeek: number;

  @Column({ nullable: false })
  toWeek: number;

  @Column({ default: true })
  visibility: boolean;
}
