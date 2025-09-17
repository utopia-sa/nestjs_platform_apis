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
import { CategoryService } from './category.service';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { RoleEnum } from 'src/user/role.enum';
import { Roles } from 'src/auth/decorators/role.decorator';
import { CreateCategoryDto } from './dto/create-category.dto';
import { User } from 'src/auth/decorators/user.decorator';
import { JwtPayload } from 'src/auth/payload/jwt.payload';

@Controller('category')
export class CategoryController {
  constructor(private categoryService: CategoryService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  createCategory(
    @Body() categoryDto: CreateCategoryDto,
    @User() user: JwtPayload,
  ) {
    return this.categoryService.createCategory(categoryDto, user);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  deleteCategory(@Param('id') id: string) {
    // console.log(id);
    return this.categoryService.deleteCategory(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  updateCategory(
    @Param('id') id: string,
    @Body() categoryDto: Partial<CreateCategoryDto>,
  ) {
    return this.categoryService.updateCategory(id, categoryDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  getCategories() {
    return this.categoryService.getCategories();
  }

  @Get('services')
  @UseGuards(JwtAuthGuard)
  getCategoriesWithServices() {
    return this.categoryService.getCategoriesWithServices();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  getCategoryById(@Param('id') id: string) {
    return this.categoryService.getCategoryById(id);
  }
}
