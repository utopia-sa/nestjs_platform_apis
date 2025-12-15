import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import { User } from '../auth/decorators/user.decorator';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { RolesGuard } from '../auth/guards/role.guard';
import { RoleEnum } from '../user/role.enum';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { Roles } from '../auth/decorators/role.decorator';
import { SubCategoryService } from './sub-category.service';
import { CreateSubCategoryDto } from './dto/create-sub-category.dto';
import { UpdateSubCategoryDto } from './dto/update-sub-category.dto';

@Controller('subCategory')
export class subCategoryController {
  constructor(private subCategoryService: SubCategoryService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  createSubCategory(
    @Body() subCategoryDto: CreateSubCategoryDto,
    @User() user: JwtPayload,
  ) {
    return this.subCategoryService.createSubCategory(subCategoryDto, user);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  deleteSubCategory(@Param('id') id: string) {
    return this.subCategoryService.deleteSubCategory(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  updateSubCategory(
    @Param('id') id: string,
    @Body() subCategoryDto: UpdateSubCategoryDto,
  ) {
    return this.subCategoryService.updateSubCategory(id, subCategoryDto);
  }

  @Get('public')
  getPublicSubCategories() {
    return this.subCategoryService.getPublicSubCategories();
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  getSubCategories() {
    return this.subCategoryService.getSubCategories();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  getSubCategoryById(@Param('id') id: string) {
    return this.subCategoryService.getSubCategoryById(id);
  }
}
