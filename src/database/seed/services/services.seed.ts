import { CategoryEntity } from 'src/category/category.entity';
import { SubCategoryEntity } from 'src/sub-category/sub-category.entity';
import { UserEntity } from 'src/user/user.entity';
import { DataSource } from 'typeorm';

export async function seedLanguageServices(dataSource: DataSource) {
  const userRepository = dataSource.getRepository(UserEntity);
  const categoryRepository = dataSource.getRepository(CategoryEntity);
  const serviceRepository = dataSource.getRepository(SubCategoryEntity);

  // Find admin user
  const adminUser = await userRepository.findOneBy({
    identifier: 'admin@example.com',
  });
  if (!adminUser) {
    throw new Error('Admin user not found');
  }

  // Find "Language" category (not deleted)
  const languageCategory = await categoryRepository.findOneBy({
    name: 'Language',
    deletedDate: undefined,
  });
  if (!languageCategory) {
    throw new Error('"Language" category not found');
  }

  // Define the service seeds
  const services = [
    {
      name: 'Intensive',
      nameAr: 'مكثف',
      description: 'Intensive language learning course.',
      descriptionAr: 'دورة تعلم لغة مكثفة.',
    },
    {
      name: 'Semi-Intensive',
      nameAr: 'نصف مكثف',
      description: 'Semi-intensive language learning course.',
      descriptionAr: 'دورة تعلم لغة نصف مكثفة.',
    },
    {
      name: 'General',
      nameAr: 'عام',
      description: 'General language course.',
      descriptionAr: 'دورة لغة عامة.',
    },
    {
      name: 'IELTS',
      nameAr: 'آيلتس',
      description: 'IELTS preparation course.',
      descriptionAr: 'دورة تحضيرية لاختبار الآيلتس.',
    },
  ];

  // Insert services, avoiding duplicates
  for (const serviceData of services) {
    const exists = await serviceRepository.findOneBy({
      name: serviceData.name,
      category: { id: languageCategory.id },
    });
    if (!exists) {
      const service = serviceRepository.create({
        ...serviceData,
        category: languageCategory,
        visibility: true,
        owner: adminUser,
      });
      await serviceRepository.save(service);
    }
  }
}
