import { BaseEntity } from 'src/database/base-entity';
import { Column, Entity } from 'typeorm';

@Entity()
export class Country extends BaseEntity {
  @Column()
  name: string;

  @Column({ length: 2 })
  code: string;

  @Column()
  currency: string;

  @Column()
  phoneCode: string;

  @Column()
  continent: string;

  @Column()
  capital: string;

  @Column({ default: true })
  isActive: boolean;
}
