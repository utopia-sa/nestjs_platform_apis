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
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 0 })
  getPackages(
    @Query('limit', new DefaultValuePipe(3), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(0), ParseIntPipe) offset: number,
  ) {
    console.log(limit, offset);
    return this.packageService.getPublicPackages(limit, offset);
  }
}
