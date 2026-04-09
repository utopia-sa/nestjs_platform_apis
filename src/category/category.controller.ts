import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { CacheInterceptor } from '@nestjs/cache-manager';
import { CategoryService } from './category.service';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/role.guard';
import { B2C_ROLES, B2B_ROLES, PLATFORM_ROLES } from '../user/role.enum';
import { Roles } from '../auth/decorators/role.decorator';
import { CreateCategoryDto } from './dto/create-category.dto';
import { User } from '../auth/decorators/user.decorator';
import { JwtPayload } from '../auth/payload/jwt.payload';

@Controller('category')
export class CategoryController {
  constructor(private categoryService: CategoryService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
  createCategory(
    @Body() categoryDto: CreateCategoryDto,
    @User() user: JwtPayload,
  ) {
    return this.categoryService.createCategory(categoryDto, user);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
  deleteCategory(@Param('id') id: string) {
    // // console.log(id);
    return this.categoryService.deleteCategory(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
  updateCategory(
    @Param('id') id: string,
    @Body() categoryDto: Partial<CreateCategoryDto>,
  ) {
    return this.categoryService.updateCategory(id, categoryDto);
  }

  @Get()
  @UseInterceptors(CacheInterceptor)
  getCategories() {
    return this.categoryService.getCategories();
  }

  @Get('sub-categories')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(CacheInterceptor)
  getCategoriesWithServices() {
    return this.categoryService.getCategoriesWithSubCategories();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  getCategoryById(@Param('id') id: string) {
    return this.categoryService.getCategoryById(id);
  }
}
