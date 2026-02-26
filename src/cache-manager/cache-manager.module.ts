import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [
    CacheModule.register({
      ttl: 600000, // Cache expiration time in milliseconds (10 minutes)
      max: 100, // Maximum number of items in cache
    }),
  ],
  exports: [CacheModule],
})
export class CacheManagerModule {}
