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

import { JwtPayload } from '../auth/payload/jwt.payload';
import { User } from '../auth/decorators/user.decorator';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/role.guard';
import { RoleEnum } from '../user/role.enum';
import { Roles } from '../auth/decorators/role.decorator';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { CacheKey, CacheTTL } from '@nestjs/cache-manager';
import { ApiParam, ApiQuery } from '@nestjs/swagger';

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

  @Get('branch/:instituteBranchId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  @ApiParam({
    name: 'instituteBranchId',
    required: true,
    type: String,
    example: 'branch123',
  })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  getInstituteBranchCourses(
    @Param('instituteBranchId') instituteBranchId: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  ) {
    return this.courseService.getInstituteBranchCourses(
      limit,
      offset,
      instituteBranchId,
    );
  }

  @Get('public')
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
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  updateInstitute(
    @Param('id') id: string,
    @Body() programBody: Partial<CreateCourseDto>,
  ) {
    return this.courseService.updateCourse(id, programBody);
  }

  // @Get('filter')
  // @ApiQuery({ name: 'name', required: false, type: String })
  // @ApiQuery({ name: 'countryId', required: false, type: String })
  // @ApiQuery({ name: 'stateId', required: false, type: String })
  // @ApiQuery({ name: 'cityId', required: false, type: String })
  // @ApiQuery({
  //   name: 'limit',
  //   required: false,
  //   type: Number,
  //   description: 'Max items per page',
  //   example: 10,
  // })
  // @ApiQuery({
  //   name: 'offset',
  //   required: false,
  //   type: Number,
  //   description: 'Page offset/index to start',
  //   example: 1,
  // })
  // getCoursesByLocation(
  //   @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  //   @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  //   @Query('name') name?: string,
  //   @Query('countryId') country?: string,
  //   @Query('stateId') state?: string,
  //   @Query('cityId') city?: string,
  // ) {
  //   return this.courseService.filterCourses(limit, offset, {
  //     country,
  //     state,
  //     city,
  //     name,
  //   });
  // }
}
