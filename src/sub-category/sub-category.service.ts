import { Injectable, HttpException, HttpStatus } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { createMessageResponse } from '../utils/response-message.util';
import { checkUpdateBody } from '../utils/check-partial-update.util';
import { SubCategoryEntity } from './sub-category.entity';
import { CreateSubCategoryDto } from './dto/create-sub-category.dto';
import { UpdateSubCategoryDto } from './dto/update-sub-category.dto';

@Injectable()
export class SubCategoryService {
  constructor(
    @InjectRepository(SubCategoryEntity)
    private subCategoryRepository: Repository<SubCategoryEntity>,
  ) {}

  async createSubCategory(
    subCategoryDto: CreateSubCategoryDto,
    user: JwtPayload,
  ) {
    const subCategory = this.subCategoryRepository.create({
      ...subCategoryDto,
      owner: { id: user.id },
      category: { id: subCategoryDto.categoryId },
    });
    return await this.subCategoryRepository.save(subCategory);
  }

  async deleteSubCategory(id: string) {
    const subCategory = await this.subCategoryRepository.findOne({
      where: { id: id },
    });
    if (!subCategory) {
      throw new HttpException('subCategory not found', HttpStatus.NOT_FOUND);
    }
    await this.subCategoryRepository.softDelete(subCategory.id);
    return createMessageResponse('subCategory deleted successfully');
  }

  async updateSubCategory(id: string, subCategoryDto: UpdateSubCategoryDto) {
    checkUpdateBody(subCategoryDto);
    const subCategory = await this.subCategoryRepository.findOne({
      where: { id: id },
    });
    if (!subCategory) {
      throw new HttpException('subCategory not found', HttpStatus.NOT_FOUND);
    }
    Object.assign(subCategory, subCategoryDto);
    if (subCategoryDto.categoryId) {
      subCategory.category = { id: subCategoryDto.categoryId } as any;
    }
    return await this.subCategoryRepository.save(subCategory);
  }

  getSubCategories() {
    return this.subCategoryRepository.find({ relations: { category: true } });
  }

  getPublicSubCategories() {
    return this.subCategoryRepository.find({
      select: {
        name: true,
        nameAr: true,
        description: true,
        descriptionAr: true,
      },
      where: { visibility: true },
    });
  }

  async getSubCategoryById(id: string) {
    const subCategory = await this.subCategoryRepository.findOne({
      where: { id: id },
      relations: { category: true },
    });
    if (!subCategory) {
      throw new HttpException('subCategory not found', HttpStatus.NOT_FOUND);
    }
    return subCategory;
  }
}
