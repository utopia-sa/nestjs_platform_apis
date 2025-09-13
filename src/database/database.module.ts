// src/database/database.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '../config/config.module'; // Import your ConfigModule
import { DatabaseConfigService } from './database.service';
import { ConfigService } from '../config/config.service';

// ```typescript src/database/database.module.ts
// ... existing code ...

@Module({
  imports: [
    ConfigModule, // Import the ConfigModule
    TypeOrmModule.forRootAsync({
      useClass: DatabaseConfigService,
      inject: [ConfigService], // Injecting the ConfigService directly
    }),
  ],
  providers: [DatabaseConfigService],
})
export class DatabaseModule {}

// ... rest of code ...
