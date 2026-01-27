import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { UserService } from './user.service';
import { ApiQuery } from '@nestjs/swagger';

@Controller('users')
export class UserController {
  constructor(private userService: UserService) {}

  @Get('students')
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'nameSearchString', required: false, example: '' })
  @ApiQuery({ name: 'emailSearchString', required: false, example: '' })
  @ApiQuery({ name: 'phoneSearchString', required: false, example: '' })
  // @ApiQuery({ name: 'nameString', required: false, example: '' })
  mostScoredStories(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('nameSearchString') nameSearchString?: string,
    @Query('emailSearchString') emailSearchString?: string,
    @Query('phoneSearchString') phoneSearchString?: string,
    // @Query('searchString') searchString?: string,
  ) {
    return this.userService.getStudents(
      limit,
      offset,
      nameSearchString,
      emailSearchString,
      phoneSearchString,
    );
  }

  @Get('admins')
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'nameSearchString', required: false, example: '' })
  @ApiQuery({ name: 'emailSearchString', required: false, example: '' })
  @ApiQuery({ name: 'phoneSearchString', required: false, example: '' })
  // @ApiQuery({ name: 'nameString', required: false, example: '' })
  getAdmins(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('nameSearchString') nameSearchString?: string,
    @Query('emailSearchString') emailSearchString?: string,
    @Query('phoneSearchString') phoneSearchString?: string,
    // @Query('searchString') searchString?: string,
  ) {
    return this.userService.getStudents(
      limit,
      offset,
      nameSearchString,
      emailSearchString,
      phoneSearchString,
    );
  }
}
