import { CategoryEntity } from 'src/category/category.entity';
import { ServiceEntity } from 'src/service/service.entity';
import { UserEntity } from 'src/user/user.entity';
import { DataSource } from 'typeorm';

export async function seedLanguageServices(dataSource: DataSource) {
  const userRepository = dataSource.getRepository(UserEntity);
  const categoryRepository = dataSource.getRepository(CategoryEntity);
  const serviceRepository = dataSource.getRepository(ServiceEntity);

  // Find admin user
  const adminUser = await userRepository.findOneBy({
    email: 'admin@example.com',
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
      name_ar: 'مكثف',
      description: 'Intensive language learning course.',
      description_ar: 'دورة تعلم لغة مكثفة.',
    },
    {
      name: 'Semi-Intensive',
      name_ar: 'نصف مكثف',
      description: 'Semi-intensive language learning course.',
      description_ar: 'دورة تعلم لغة نصف مكثفة.',
    },
    {
      name: 'General',
      name_ar: 'عام',
      description: 'General language course.',
      description_ar: 'دورة لغة عامة.',
    },
    {
      name: 'IELTS',
      name_ar: 'آيلتس',
      description: 'IELTS preparation course.',
      description_ar: 'دورة تحضيرية لاختبار الآيلتس.',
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
