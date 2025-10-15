import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [
    CacheModule.register({
      ttl: 5000, // Cache expiration time in milliseconds
      max: 10, // Maximum number of items in cache
    }),
  ],
})
export class CacheMangerModule {}
