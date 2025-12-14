import { Module } from '@nestjs/common';
import { subCategoryController } from './sub-category.controller';
import { SubCategoryService } from './sub-category.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubCategoryEntity } from './sub-category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SubCategoryEntity])],
  controllers: [subCategoryController],
  providers: [SubCategoryService],
})
export class ServiceModule {}
