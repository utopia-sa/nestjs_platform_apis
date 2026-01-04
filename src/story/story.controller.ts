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
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { User } from 'src/auth/decorators/user.decorator';
import { Public } from 'src/auth/decorators/public.decorator';

@Controller('stories')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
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
