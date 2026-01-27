import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  ParseIntPipe,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { Public } from 'src/auth/decorators/public.decorator';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { RoleEnum } from './role.enum';
import { Roles } from 'src/auth/decorators/role.decorator';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleEnum.ADMIN)
@ApiBearerAuth('Authorization')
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
    return this.userService.getAdmins(
      limit,
      offset,
      nameSearchString,
      emailSearchString,
      phoneSearchString,
    );
  }
}
