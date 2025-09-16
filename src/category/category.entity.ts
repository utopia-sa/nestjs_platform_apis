import { BaseEntity } from 'src/database/base-entity';
import { UserEntity } from 'src/user/user.entity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

@Entity('category')
export class CategoryEntity extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column({ nullable: true })
  description: string;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  owner: UserEntity;
}
