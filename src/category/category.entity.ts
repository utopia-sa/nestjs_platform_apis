import { BaseEntity } from 'src/database/base-entity';
import { UserEntity } from 'src/user/user.entity';
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';

@Entity('category')
@Index('IDX_UNIQUE_CATEGORY_NAME', ['name'], {
  unique: true,
  where: '"deleted_date" IS NULL',
})
export class CategoryEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;
}
