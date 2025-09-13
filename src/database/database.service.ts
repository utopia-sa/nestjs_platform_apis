// // src/database/database.service.ts
// import { Injectable, OnModuleInit } from '@nestjs/common';
// import { createConnection } from 'typeorm';
// import { IDatabaseConfig } from '../config/sections/database/database.interface';
// import { ConfigService } from '../config/config.service';

// @Injectable()
// export class DatabaseService implements OnModuleInit {
//   private connection: any;

//   constructor(private configService: ConfigService) {}

//   onModuleInit() {
//     const dbConfig: IDatabaseConfig = this.configService.database; // Ensure this is correctly accessed
//     if (!dbConfig) {
//       throw new Error('Database config not found in ConfigService');
//     }

//     this.connection = createConnection({
//       type: 'postgres',
//       url: dbConfig.databaseUrl,
//       port: dbConfig.databasePort,
//       synchronize: true,
//       entities: [__dirname + '/../**/*.entity{.ts,.js}'],
//       migrations: [__dirname + '/migrations/*{.ts,.js}'],
//     });
//   }

//   getConnection() {
//     // eslint-disable-next-line @typescript-eslint/no-unsafe-return
//     return this.connection;
//   }
// }

import { Injectable } from '@nestjs/common';

import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';
import { ConfigService } from '../config/config.service';

@Injectable()
export class DatabaseConfigService implements TypeOrmOptionsFactory {
  constructor(private configService: ConfigService) {
    console.log('DatabaseConfigService initialized with:', configService);
  }

  createTypeOrmOptions(): TypeOrmModuleOptions {
    const dbUrl = this.configService.database.databaseUrl;
    // const dbConfig = dbUrl;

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
