import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CategoryEntity } from './category.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateCategoryDto } from './dto/create-category.dto';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { createMessageResponse } from '../utils/response-message.util';
import { checkUpdateBody } from '../utils/check-partial-update.util';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(CategoryEntity)
    private categoryRepository: Repository<CategoryEntity>,
  ) {}
  async findCategoryByNameWithDeleted(name: string) {
    return await this.categoryRepository.findOne({
      where: { name: name },
      withDeleted: true,
    });
  }

  private async restoreDeletedCategory(
    category: CategoryEntity,
    user: JwtPayload,
  ) {
    const restoredCategory = this.categoryRepository.create({
      ...category,
      deletedDate: null,
      owner: { id: user.id },
    });
    // // console.log('restoredCategory', restoredCategory);
    return await this.categoryRepository.save(restoredCategory);
  }

  async createCategory(createCategory: CreateCategoryDto, user: JwtPayload) {
    const category = await this.findCategoryByNameWithDeleted(
      createCategory.name,
    );
    // // console.log('category', category);

    if (category) {
      const isDeleted = category?.deletedDate ? true : false;
      //   // console.log('isDeleted', isDeleted);

      if (isDeleted) {
        return await this.restoreDeletedCategory(category, user);
      }

      throw new HttpException(
        'Category with this name already exists',
        HttpStatus.BAD_REQUEST,
      );
    }

    const categoryMeta = this.categoryRepository.create({
      ...createCategory,
      owner: { id: user.id },
    });
    return await this.categoryRepository.save(categoryMeta);
  }

  async deleteCategory(id: string) {
    const category = await this.categoryRepository.findOne({
      where: { id: id },
    });
    if (!category) {
      throw new HttpException('Category not found', HttpStatus.NOT_FOUND);
    }
    await this.categoryRepository.softDelete(category.id);
    return createMessageResponse('Category deleted successfully');
  }

  async updateCategory(id: string, categoryDto: Partial<CreateCategoryDto>) {
    checkUpdateBody(categoryDto);
    const category = await this.categoryRepository.findOne({
      where: { id: id },
    });
    if (!category) {
      throw new HttpException('Category not found', HttpStatus.NOT_FOUND);
    }
    Object.assign(category, categoryDto);
    return await this.categoryRepository.save(category);
  }

  getCategories() {
    return this.categoryRepository.find({
      select: {
        id: true,
        name: true,
        nameAr: true,
        description: true,
        descriptionAr: true,
      },
    });
  }

  getCategoriesWithServices() {
    return this.categoryRepository.find({ relations: { subCategories: true } });
  }

  async getCategoryById(id: string) {
    const category = await this.categoryRepository.findOne({
      where: { id: id },
    });
    if (!category) {
      throw new HttpException('Category not found', HttpStatus.NOT_FOUND);
    }
    return category;
  }
}
