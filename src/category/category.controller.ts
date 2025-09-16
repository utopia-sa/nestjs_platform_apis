import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { CategoryService } from './category.service';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { RoleEnum } from 'src/user/role.enum';
import { Roles } from 'src/auth/decorators/role.decorator';
import { CreateCategoryDto } from './dto/create-category.dto';
import { User } from 'src/auth/decorators/user.decorator';
import { JwtPayload } from 'src/auth/pyload/jwt.payload';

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
}
