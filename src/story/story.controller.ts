import {
  Body,
  Controller,
  Get,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { CreateStoryDto } from './dto/create-story.dto';
import { StoryService } from './story.service';

@Controller('stories')
export class StoryController {
  constructor(private storyService: StoryService) {}
  @Post()
  create(@Body() createStoryDto: CreateStoryDto) {
    return this.storyService.createStory(createStoryDto);
  }

  @Get('public')
  mostScoredStories(@Query('limit', ParseIntPipe) limit: number = 3) {
    return this.storyService.mostScoredStories(limit);
  }
}
