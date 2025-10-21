import {
  Body,
  Controller,
  Get,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CreateStoryDto } from './dto/create-story.dto';
import { StoryService } from './story.service';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RoleEnum } from 'src/user/role.enum';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/role.guard';

@Controller('stories')
export class StoryController {
  constructor(private storyService: StoryService) {}
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  create(@Body() createStoryDto: CreateStoryDto) {
    return this.storyService.createStory(createStoryDto);
  }

  @Get('public')
  mostScoredStories(@Query('limit', ParseIntPipe) limit: number = 3) {
    return this.storyService.mostScoredStories(limit);
  }
}
