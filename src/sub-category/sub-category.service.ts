import { Injectable, HttpException, HttpStatus } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { createMessageResponse } from '../utils/response-message.util';
import { checkUpdateBody } from '../utils/check-partial-update.util';
import { SubCategoryEntity } from './sub-category.entity';
import { CreateSubCategoryDto } from './dto/create-sub-category.dto';
import { UpdateSubCategoryDto } from './dto/update-sub-category.dto';
import { LexoRank } from '@dalet-oss/lexorank';
import { MoveSubCategoryDto } from './dto/move-sub-category.dto';
import { generateLexorank } from 'src/utils/rank.util';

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
    const lastSubCategory = await this.subCategoryRepository.find({
      where: { category: { id: subCategoryDto.categoryId } },
      order: { sortableKey: 'DESC' },
    });

    const lastSortableKey =
      lastSubCategory.at(-1)?.sortableKey || LexoRank.middle().toString();

    const subCategory = this.subCategoryRepository.create({
      ...subCategoryDto,
      owner: { id: user.id },
      category: { id: subCategoryDto.categoryId },
      sortableKey: lastSortableKey,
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
    return this.subCategoryRepository.find({
      relations: { category: true },
      order: { sortableKey: 'ASC' },
    });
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
      order: { sortableKey: 'ASC' },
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

  async moveSubCategoryLexorank(body: MoveSubCategoryDto) {
    const { subCategoryId, afterId, beforeId } = body;

    const subCategoryIds: string[] = [subCategoryId, afterId, beforeId].filter(
      (id): id is string => !!id,
    );

    const subCategories = await this.subCategoryRepository.find({
      where: { id: In(subCategoryIds) },
      relations: { category: true },
    });

    const selectedSubCategory = subCategories.find(
      (subCategory) => subCategory.id === subCategoryId,
    );

    if (!selectedSubCategory) {
      throw new HttpException('subCategory not found', HttpStatus.NOT_FOUND);
    }

    const prevSubCategory = afterId
      ? subCategories.find((s) => s.id === afterId)
      : null;
    const nextSubCategory = beforeId
      ? subCategories.find((s) => s.id === beforeId)
      : null;

    const newRank = generateLexorank(
      prevSubCategory?.sortableKey || null,
      nextSubCategory?.sortableKey || null,
    );

    selectedSubCategory.sortableKey = newRank;
    await this.subCategoryRepository.save(selectedSubCategory);

    return selectedSubCategory;
  }
}
