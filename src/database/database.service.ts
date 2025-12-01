import { Injectable } from '@nestjs/common';

import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';
import { ConfigService } from '../config/config.service';

@Injectable()
export class DatabaseConfigService implements TypeOrmOptionsFactory {
  constructor(private configService: ConfigService) {
    // console.log('DatabaseConfigService initialized');
    // // console.log('DatabaseConfigService initialized with:', configService);
  }

  createTypeOrmOptions(): TypeOrmModuleOptions {
    const dbUrl = this.configService.database.databaseUrl;

    if (!dbUrl) {
      throw new Error('Database config not found in ConfigService');
    }

    return {
      type: 'postgres',
      url: dbUrl,
      schema: 'public',
      // host: dbConfig.hostname,
      // port: this.configService.database.databasePort,
      // username: dbConfig.username,
      // password: dbConfig.password,
      // database: process.env.DATABASE_NAME || 'my_database',
      // schema: process.env.DATABASE_SCHEMA || 'public',

      entities: [__dirname + '/../**/*.entity{.ts,.js}'],
      synchronize: true,
    };
  }
}
