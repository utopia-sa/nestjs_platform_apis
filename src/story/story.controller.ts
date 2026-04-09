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
import { Roles } from '../auth/decorators/role.decorator';
import { B2C_ROLES, B2B_ROLES, PLATFORM_ROLES } from '../user/role.enum';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/role.guard';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { User } from '../auth/decorators/user.decorator';
import { Public } from '../auth/decorators/public.decorator';

@Controller('stories')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
export class StoryController {
  constructor(private storyService: StoryService) {}

  @Post()
  create(@User() user: JwtPayload, @Body() createStoryDto: CreateStoryDto) {
    return this.storyService.createStory(user, createStoryDto);
  }

  @Post('enable')
  enableStory(@Body('ids') ids: string[]) {
    return this.storyService.enableStories(ids);
  }

  @Get('public')
  @Public()
  mostScoredStories(@Query('limit', ParseIntPipe) limit: number = 3) {
    return this.storyService.mostScoredStories(limit);
  }
}
