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

import { CreatePackageDto } from './dto/create-package.dto';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { User } from 'src/auth/decorators/user.decorator';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { RoleEnum } from 'src/user/role.enum';
import { Roles } from 'src/auth/decorators/role.decorator';
import { PackageService } from './package.service';
import { CacheKey, CacheTTL } from '@nestjs/cache-manager';
import { ApiQuery } from '@nestjs/swagger';

@Controller('packages')
export class packageController {
  constructor(private packageService: PackageService) {}
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  createProgram(
    @User() user: JwtPayload,
    @Body() createPackageDto: CreatePackageDto,
  ) {
    return this.packageService.createPackage(user, createPackageDto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  updateInstitute(
    @Param('id') id: string,
    @Body() programBody: Partial<CreatePackageDto>,
  ) {
    return this.packageService.updatePackage(id, programBody);
  }

  @Get('public')
  @CacheKey('package')
  @CacheTTL(10000)
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  getPackages(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  ) {
    return this.packageService.getPublicPackages(limit, offset);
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
  getPackagesByLocation(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('name') name?: string,
    @Query('countryId') country?: string,
    @Query('stateId') state?: string,
    @Query('cityId') city?: string,
  ) {
    return this.packageService.filterPackages(limit, offset, {
      country,
      state,
      city,
      name,
    });
  }
}
