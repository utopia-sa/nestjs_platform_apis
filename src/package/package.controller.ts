import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  ParseUUIDPipe,
  Query,
  DefaultValuePipe,
  ParseIntPipe,
  Delete,
  Patch,
} from '@nestjs/common';
import { PackageService } from './package.service';
import { CreatePackageDto } from './dto/create-package.dto';

import { Roles } from 'src/auth/decorators/role.decorator';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { RoleEnum } from 'src/user/role.enum';
import { ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';
import { UpdatePackageDto } from './dto/update-package.dto';
import { Public } from 'src/auth/decorators/public.decorator';

@Controller('packages')
@ApiBearerAuth('Authorization')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleEnum.ADMIN)
export class PackageController {
  constructor(private readonly packageService: PackageService) {}

  @Post()
  async createPackage(@Body() createPackageDto: CreatePackageDto) {
    return await this.packageService.createPackage(createPackageDto);
  }

  @Get('public')
  @Public()
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  // @ApiQuery({ name: 'searchString', required: false, type: String })
  @ApiQuery({ name: 'visibility', required: false, type: Boolean })
  async findAll(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    // @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    // @Query('searchString') searchString?: string,
    @Query('visibility') visibility?: boolean,
  ) {
    return await this.packageService.findAll(limit, offset, visibility);
  }

  @Get('institute/:id')
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  @ApiParam({
    name: 'id',
    required: true,
    type: String,
    example: '',
    description: 'id of the Institute Branch',
  })
  @ApiQuery({ name: 'visibility', required: false, type: Boolean })
  async findByInstitute(
    @Param('id') instituteId: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('visibility') visibility?: boolean,
  ) {
    return await this.packageService.findByInstitute(
      instituteId,
      limit,
      offset,
      visibility,
    );
  }

  // @Get('course/:id')
  // @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  // @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  // @ApiParam({
  //   name: 'id',
  //   required: true,
  //   type: String,
  //   example: '',
  //   description: 'id of the course',
  // })
  // async findByCourse(
  //   @Param('id') courseId: string,
  //   @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  //   @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  // ) {
  //   return await this.packageService.findByCourse(courseId, limit, offset);
  // }

  @Get(':id')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  @Public()
  async findOne(@Param('id') id: string) {
    return await this.packageService.findOne(id);
  }

  @Patch(':id')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  async update(
    @Param('id') id: string,
    @Body() updatePackageDto: UpdatePackageDto,
  ) {
    return await this.packageService.update(id, updatePackageDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.packageService.remove(id);
  }

  @Get('duration/:courseId')
  async getPackageDurationForCourse(
    @Param('courseId', new ParseUUIDPipe()) courseId: string,
  ) {
    return this.packageService.getPackageDurationForCourse(courseId);
  }

  @Post(':id/toggle-visibility')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(RoleEnum.ADMIN)
  @ApiParam({
    name: 'id',
    required: true,
    type: String,
    description: 'The ID of the package to enable or disable visibility',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  visibilityToggle(@Param('id') id: string) {
    return this.packageService.visibilityToggle(id);
  }
}
