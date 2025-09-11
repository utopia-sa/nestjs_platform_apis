import { Module } from '@nestjs/common';
import { ConfigModule } from '../config/config.module'; // Make sure this exists and exports ConfigService
import { databaseProvider } from './database.provider';

@Module({
  imports: [ConfigModule],
  providers: [databaseProvider],
  exports: ['DATABASE_CONNECTION'],
})
export class DatabaseModule {}
