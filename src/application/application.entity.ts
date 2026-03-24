import { BaseEntity } from '../database/base-entity';
import { UserEntity } from '../user/entities/user.entity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { StatusEnum } from './status.enum';
import { AIQueryable } from '../utils/decorator/ai.decorator';
import { SubCategoryEntity } from '../sub-category/sub-category.entity';

@Entity('applications')
@AIQueryable({
  excludeColumns: ['userLegalName', 'userEmail', 'userPhone', 'owner'],
})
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

  @ManyToOne(() => SubCategoryEntity, { nullable: false })
  @JoinColumn()
  subCategory: SubCategoryEntity;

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
