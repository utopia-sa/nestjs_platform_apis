import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { StoryEntity } from './story.entity';
import { In, Repository } from 'typeorm';
import { CreateStoryDto } from './dto/create-story.dto';
import { translate } from '@vitalets/google-translate-api';
import { JwtPayload } from '../auth/payload/jwt.payload';

@Injectable()
export class StoryService {
  constructor(
    @InjectRepository(StoryEntity)
    private storyRepo: Repository<StoryEntity>,
  ) {}

  async createStory(user: JwtPayload, createStroyDto: CreateStoryDto) {
    const userId = user.id;
    const { arabicReview, englishReview } =
      await this.getArabicAndEnglishReview(createStroyDto.review);
    const storyEntity = this.storyRepo.create({
      ...createStroyDto,
      review: englishReview,
      reviewAr: arabicReview,
      user: { id: userId },
    });
    return await this.storyRepo.save(storyEntity);
  }

  async getArabicAndEnglishReview(review: string) {
    // Simple language detection based on Arabic Unicode range
    const isArabic = /[\u0600-\u06FF]/.test(review);

    let arabicReview: string;
    let englishReview: string;

    if (isArabic) {
      arabicReview = review;
      const translation = await translate(review, { to: 'en' });
      englishReview = translation.text;
    } else {
      englishReview = review;
      const translation = await translate(review, { to: 'ar' });
      arabicReview = translation.text;
    }

    return {
      arabicReview,
      englishReview,
    };
  }

  async mostScoredStories(limit: number) {
    return await this.storyRepo.find({
      where: { visible: true },
      order: { score: 'DESC', createdDate: 'DESC' },
      take: limit,
      relations: { user: { userPlatforms: { profile: true, platform: true } } },
    });
  }

  async enableStories(storyIds: string[]) {
    const stories = await this.findStoriesOrThrow(storyIds);

    stories.forEach((story) => {
      story.visible = true;
    });
    return await this.storyRepo.save(stories);
  }

  async findStoriesOrThrow(storyIds: string[]) {
    const stories = await this.storyRepo.find({ where: { id: In(storyIds) } });

    const foundIds = stories.map((s) => s.id);

    const storiesNotFounded = storyIds.filter((id) => !foundIds.includes(id));

    if (storiesNotFounded.length > 0) {
      throw new HttpException(`This Ids Not Founded`, HttpStatus.BAD_REQUEST);
    }
    return stories;
  }
}
