import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

// import { CreatecourseDto } from './dto/create-course.dto';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { User } from 'src/auth/decorators/user.decorator';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { RoleEnum } from 'src/user/role.enum';
import { Roles } from 'src/auth/decorators/role.decorator';
// import { courseService } from './course.service';
import { CacheKey, CacheTTL } from '@nestjs/cache-manager';
import { ApiQuery } from '@nestjs/swagger';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';

@Controller('courses')
export class CourseController {
  constructor(private courseService: CourseService) {}
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  createProgram(
    @User() user: JwtPayload,
    @Body() createCourseDto: CreateCourseDto,
  ) {
    return this.courseService.createCourse(user, createCourseDto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  updateInstitute(
    @Param('id') id: string,
    @Body() programBody: Partial<CreateCourseDto>,
  ) {
    return this.courseService.updateCourse(id, programBody);
  }

  @Get('public')
  @CacheKey('course')
  @CacheTTL(10000)
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  getcourses(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  ) {
    return this.courseService.getPublicCourses(limit, offset);
  }

  @Get('filter')
  @ApiQuery({ name: 'name', required: false, type: String })
  @ApiQuery({ name: 'countryId', required: false, type: String })
  @ApiQuery({ name: 'stateId', required: false, type: String })
  @ApiQuery({ name: 'cityId', required: false, type: String })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Max items per page',
    example: 10,
  })
  @ApiQuery({
    name: 'offset',
    required: false,
    type: Number,
    description: 'Page offset/index to start',
    example: 1,
  })
  getCoursesByLocation(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('name') name?: string,
    @Query('countryId') country?: string,
    @Query('stateId') state?: string,
    @Query('cityId') city?: string,
  ) {
    return this.courseService.filterCourses(limit, offset, {
      country,
      state,
      city,
      name,
    });
  }
}
