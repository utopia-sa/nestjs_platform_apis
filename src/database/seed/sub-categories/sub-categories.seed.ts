// import { CategoryEntity } from '../../../../category/category.entity';
// import { SubCategoryEntity } from '../../../../sub-category/sub-category.entity';
// import { UserEntity } from '../../../../user/user.entity';
import { DataSource } from 'typeorm';
import { subCategoriesSeedData } from './sub-categories-objects';
import { UserEntity } from 'src/user/entities/user.entity';
import { CategoryEntity } from 'src/category/category.entity';
import { SubCategoryEntity } from 'src/sub-category/sub-category.entity';

export async function seedLanguageServices(dataSource: DataSource) {
  const userRepository = dataSource.getRepository(UserEntity);
  const categoryRepository = dataSource.getRepository(CategoryEntity);
  const subCategoriesRepository = dataSource.getRepository(SubCategoryEntity);

  // Find admin user
  const adminUser = await userRepository.findOneBy({
    identifier: 'admin@utopia.sa',
  });
  if (!adminUser) {
    throw new Error('Admin user not found');
  }

  // Find "Language" category (not deleted)
  const languageCategory = await categoryRepository.findOneBy({
    name: 'Language Admission',
    deletedDate: undefined,
  });
  if (!languageCategory) {
    throw new Error('"Language" category not found');
  }

  // Define the service seeds

  // Insert services, avoiding duplicates
  for (const serviceData of subCategoriesSeedData) {
    const exists = await subCategoriesRepository.findOneBy({
      name: serviceData.name,
      category: { id: languageCategory.id },
    });
    if (!exists) {
      const service = subCategoriesRepository.create({
        ...serviceData,
        category: languageCategory,
        visibility: true,
        owner: adminUser,
      });
      await subCategoriesRepository.save(service);
    }
  }
}
