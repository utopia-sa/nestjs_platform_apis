import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

import { JwtPayload } from '../auth/payload/jwt.payload';
import { User } from '../auth/decorators/user.decorator';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/role.guard';
import { RoleEnum } from '../user/role.enum';
import { Roles } from '../auth/decorators/role.decorator';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { CacheKey, CacheTTL } from '@nestjs/cache-manager';
import { ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Public } from 'src/auth/decorators/public.decorator';

@Controller('courses')
@ApiBearerAuth('Authorization')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
export class CourseController {
  constructor(private courseService: CourseService) {}
  @Post()
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  createProgram(
    @User() user: JwtPayload,
    @Body() createCourseDto: CreateCourseDto,
  ) {
    return this.courseService.createCourse(user, createCourseDto);
  }

  @Post(':id/toggle-visibility')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  @ApiParam({
    name: 'id',
    required: true,
    type: String,
    description: 'The ID of the course to delete',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  visibilityToggle(@Param('id') id: string) {
    return this.courseService.visibilityToggle(id);
  }

  @Get('branch/:instituteBranchId')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(RoleEnum.ADMIN)
  @ApiParam({
    name: 'instituteBranchId',
    required: true,
    type: String,
    example: 'branch123',
  })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'searchString', required: false, example: 'Course 1' })
  @ApiQuery({
    name: 'visibility',
    required: false,
    type: Boolean,
    description: 'filter courses by visibility',
    example: true,
  })
  getInstituteBranchCourses(
    @Param('instituteBranchId') instituteBranchId: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('visibility') visibility?: boolean,
    @Query('searchString') searchString?: string,
  ) {
    return this.courseService.getInstituteBranchCourses(
      limit,
      offset,
      instituteBranchId,
      searchString,
      visibility,
    );
  }

  @Get(':id')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(RoleEnum.ADMIN)
  @ApiParam({
    name: 'id',
    required: true,
    type: String,
    example: 'd55518f3-d9f8-4324-b139-bce6679ca2cb?offset',
  })
  getCourse(@Param('id') id: string) {
    return this.courseService.getCourse(id);
  }

  @Get('public')
  @Public()
  @CacheKey('course')
  @CacheTTL(10000)
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  getCourses(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  ) {
    return this.courseService.getPublicCourses(limit, offset);
  }

  @Patch(':id')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  @ApiBody({ type: UpdateCourseDto })
  updateInstitute(
    @Param('id') id: string,
    @Body() programBody: UpdateCourseDto,
  ) {
    return this.courseService.updateCourse(id, programBody);
  }

  @Delete(':id')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  @ApiParam({
    name: 'id',
    required: true,
    type: String,
    description: 'The ID of the course to delete',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  deleteCourse(@Param('id') id: string) {
    return this.courseService.deleteCourse(id);
  }
}
