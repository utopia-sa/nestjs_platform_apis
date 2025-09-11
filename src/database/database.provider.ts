import { Provider } from '@nestjs/common';
import { createConnection } from 'typeorm';
import { IDatabaseConfig } from '../config/sections/database/database.interface';
import { ConfigService } from '../config/config.service';

export const databaseProvider: Provider = {
  provide: 'DATABASE_CONNECTION',
  useFactory: async (configService: ConfigService) => {
    const dbConfig: IDatabaseConfig = configService.database;
    return await createConnection({
      // type: dbConfig.type,
      // host: dbConfig.host,
      // port: dbConfig.port,
      // username: dbConfig.username,
      // password: dbConfig.password,
      // database: dbConfig.database,
      // entities: dbConfig.entities,
      // synchronize: dbConfig.synchronize,
      type: 'postgres',
      url: dbConfig.databaseUrl,
      port: dbConfig.databasePort,
      synchronize: true,
      entities: [__dirname + '/../**/*.entity{.ts,.js}'],
      migrations: [__dirname + '/migrations/*{.ts,.js}'],
    });
  },
  inject: [ConfigService],
};
