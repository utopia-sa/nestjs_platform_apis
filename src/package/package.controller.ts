import {
  Body,
  Controller,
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
  getPackages(
    @Query('limit', ParseIntPipe) limit: number,
    @Query('offset', ParseIntPipe) offset: number,
  ) {
    console.log(limit);
    return this.packageService.getPublicPackages(limit, offset);
  }
}
