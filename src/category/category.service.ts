import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CategoryEntity } from './category.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateCategoryDto } from './dto/create-category.dto';
import { JwtPayload } from 'src/auth/pyload/jwt.payload';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(CategoryEntity)
    private categoryRepository: Repository<CategoryEntity>,
  ) {}
  async findCategoryByName(name: string) {
    return await this.categoryRepository.findOne({ where: { name: name } });
  }

  async createCategory(createCategory: CreateCategoryDto, user: JwtPayload) {
    const isCategoryExist = await this.findCategoryByName(createCategory.name);
    if (isCategoryExist) {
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
}
