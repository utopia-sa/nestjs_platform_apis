import { BaseEntity } from '../database/base-entity';
import { Entity, Column } from 'typeorm';

@Entity('stories')
export class StoryEntity extends BaseEntity {
  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  review: string;

  @Column()
  reviewAr: string;

  @Column()
  score: number;

  @Column()
  avatarUrl: string;
}
