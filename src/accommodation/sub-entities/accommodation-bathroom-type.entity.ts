import { AIQueryable } from '../../utils/decorator/ai.decorator';
import { BaseEntity } from '../../database/base-entity';
import { Entity, Column } from 'typeorm';

@Entity('accommodation_bathroom_types')
@AIQueryable()
export class AccommodationBathroomTypeEntity extends BaseEntity {
  //eg. None,Shared, Single
  @Column({ unique: true })
  name: string;

  @Column()
  name_ar: string;

  @Column()
  description: string;

  @Column()
  description_ar: string;

  @Column({ default: false })
  isDefault: boolean;

  @Column({ default: 1 })
  sortNumber: number;

  @Column({ nullable: true })
  iconUrl: string;

  @Column({ nullable: true })
  inPackageDescription: string;

  @Column({ nullable: true })
  inPackageDescriptionAr: string;

  @Column({ nullable: true })
  inPackageIcon: string;
}
