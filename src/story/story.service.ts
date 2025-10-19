import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { StoryEntity } from './story.entity';
import { Repository } from 'typeorm';
import { CreateStoryDto } from './dto/create-story.dto';

@Injectable()
export class StoryService {
  constructor(
    @InjectRepository(StoryEntity)
    private storyRepo: Repository<StoryEntity>,
  ) {}

  async createStory(createStroyDto: CreateStoryDto) {
    return await this.storyRepo.save(createStroyDto);
  }

  async mostScoredStories(limit: number) {
    return await this.storyRepo.find({
      order: { score: 'DESC', createdDate: 'DESC' },
      take: limit,
    });
  }
}
