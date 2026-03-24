import { UserEntity } from '../user/entities/user.entity';
import { BaseEntity } from '../database/base-entity';
import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';

@Entity('stories')
export class StoryEntity extends BaseEntity {
  @Column()
  review: string;

  @Column()
  reviewAr: string;

  @Column()
  score: number;

  @Column({ type: 'boolean', default: false })
  visible: boolean;

  @ManyToOne(() => UserEntity, {
    nullable: false,
  })
  @JoinColumn()
  user: UserEntity;
}
