import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { StoryEntity } from './story.entity';
import { Repository } from 'typeorm';
import { CreateStoryDto } from './dto/create-story.dto';
import { translate } from '@vitalets/google-translate-api';

@Injectable()
export class StoryService {
  constructor(
    @InjectRepository(StoryEntity)
    private storyRepo: Repository<StoryEntity>,
  ) {}

  async createStory(createStroyDto: CreateStoryDto) {
    const { arabicReview, englishReview } =
      await this.getArabicAndEnglishReview(createStroyDto.review);
    const storyEntity = this.storyRepo.create({
      ...createStroyDto,
      review: englishReview,
      reviewAr: arabicReview,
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
      order: { score: 'DESC', createdDate: 'DESC' },
      take: limit,
    });
  }
}
