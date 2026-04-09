import { DataSource } from 'typeorm';
import { PlatformEntity } from '../../../user/entities/platform.entity';
import { PlatformEnum } from '../../../auth/platform.enum';

export async function seedPlatforms(dataSource: DataSource) {
  const platformRepo = dataSource.getRepository(PlatformEntity);

  const existingPlatforms = await platformRepo.find();
  const enumValues = Object.values(PlatformEnum);

  const platformsToSave: PlatformEntity[] = [];

  // 1. Add missing platforms
  for (const enumValue of enumValues) {
    const exists = existingPlatforms.find((p) => p.name === enumValue);
    if (!exists) {
      platformsToSave.push(platformRepo.create({ name: enumValue }));
    }
  }

  // 2. Mark platforms for deletion if they are no longer in the enum
  const platformsToDelete: PlatformEntity[] = [];
  for (const existing of existingPlatforms) {
    if (!enumValues.includes(existing.name as any)) {
      existing.deletedDate = new Date();
      platformsToSave.push(existing);
    }
  }

  if (platformsToSave.length > 0) {
    await platformRepo.save(platformsToSave);
  }
}
