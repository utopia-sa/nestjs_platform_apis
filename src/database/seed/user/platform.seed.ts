import { DataSource } from 'typeorm';
import { PlatformEntity } from '../../../user/entities/platform.entity';
import { PlatformEnum } from '../../../auth/platform.enum';

export async function seedPlatforms(dataSource: DataSource) {
  const platformRepo = dataSource.getRepository(PlatformEntity);

  const platforms = [
    { name: PlatformEnum.B2B, description: 'Business to Business Platform' },
    { name: PlatformEnum.B2C, description: 'Business to Consumer Platform' },
    { name: PlatformEnum.DASHBOARD, description: 'Admin Dashboard Platform' },
  ];

  for (const p of platforms) {
    const exists = await platformRepo.findOneBy({ name: p.name });
    if (!exists) {
      const platform = platformRepo.create(p);
      await platformRepo.save(platform);
    }
  }
}
