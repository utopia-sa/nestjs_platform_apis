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
import { B2C_ROLES, B2B_ROLES, PLATFORM_ROLES } from '../user/role.enum';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { Roles } from '../auth/decorators/role.decorator';
import { SubCategoryService } from './sub-category.service';
import { CreateSubCategoryDto } from './dto/create-sub-category.dto';
import { UpdateSubCategoryDto } from './dto/update-sub-category.dto';
import { Public } from '../auth/decorators/public.decorator';
import { MoveSubCategoryDto } from './dto/move-sub-category.dto';
import { ApiBearerAuth, ApiBody } from '@nestjs/swagger';

@Controller('subCategory')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
@ApiBearerAuth('Authorization')
export class subCategoryController {
  constructor(private subCategoryService: SubCategoryService) {}

  @Post()
  createSubCategory(
    @Body() subCategoryDto: CreateSubCategoryDto,
    @User() user: JwtPayload,
  ) {
    return this.subCategoryService.createSubCategory(subCategoryDto, user);
  }

  @Get('public')
  @Public()
  getPublicSubCategories() {
    return this.subCategoryService.getPublicSubCategories();
  }

  @Patch('move')
  @ApiBody({ type: MoveSubCategoryDto })
  @Public()
  async moveSubCategory(@Body() body: MoveSubCategoryDto) {
    return this.subCategoryService.moveSubCategoryLexorank(body);
  }

  @Get()
  getSubCategories() {
    return this.subCategoryService.getSubCategories();
  }

  @Delete(':id')
  deleteSubCategory(@Param('id') id: string) {
    return this.subCategoryService.deleteSubCategory(id);
  }

  @Patch(':id')
  updateSubCategory(
    @Param('id') id: string,
    @Body() subCategoryDto: UpdateSubCategoryDto,
  ) {
    return this.subCategoryService.updateSubCategory(id, subCategoryDto);
  }

  @Get(':id')
  getSubCategoryById(@Param('id') id: string) {
    return this.subCategoryService.getSubCategoryById(id);
  }
}
