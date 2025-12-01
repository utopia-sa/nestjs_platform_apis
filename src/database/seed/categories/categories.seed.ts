import { CategoryEntity } from 'src/category/category.entity';
import { UserEntity } from 'src/user/user.entity';
import { DataSource } from 'typeorm';

export async function seedCategories(dataSource: DataSource) {
  const userRepository = dataSource.getRepository(UserEntity);
  const categoryRepository = dataSource.getRepository(CategoryEntity);

  const categoryRecordsCount = await categoryRepository.count();

  const isCategoriesExist = categoryRecordsCount > 0 ? true : false;
  if (isCategoriesExist) {
    // console.log('Categories is Already exist');
    return;
  }

  // Find the admin user
  const adminUser = await userRepository.findOneBy({
    identifier: 'admin@example.com',
  });

  if (!adminUser) {
    throw new Error('Admin user not found');
  }

  // Create categories
  const categories = [
    {
      name: 'Language',
      nameAr: 'اللغه',
      description:
        'Categories related to language learning, teaching, and services.',
      descriptionAr: 'الفئات المتعلقة بتعلم وتعليم وخدمات اللغة.',
      owner: adminUser,
    },
    {
      name: 'Academic',
      nameAr: 'أكاديمي',
      description: 'Categories for academic services and education.',
      descriptionAr: 'الفئات الخاصة بالخدمات الأكاديمية والتعليم.',
      owner: adminUser,
    },
  ];

  // Insert categories (avoid duplicates if needed)
  for (const categoryData of categories) {
    const exists = await categoryRepository.findOneBy({
      name: categoryData.name,
    });
    if (!exists) {
      const category = categoryRepository.create(categoryData);
      await categoryRepository.save(category);
    }
  }
}
