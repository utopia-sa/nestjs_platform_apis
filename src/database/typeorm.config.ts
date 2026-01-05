import { DataSource } from 'typeorm';
import { ConfigService } from '../config/config.service';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';

async function createDataSource() {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false,
  });

  const configService = app.get(ConfigService);
  const dbUrl = configService.database.databaseUrl;
  const schema = configService.database.databaseSchema;
  await app.close();

  return new DataSource({
    type: 'postgres',
    url: dbUrl,
    schema: schema,
    entities: [__dirname + '/../**/*.entity{.ts,.js}'],
    synchronize: false,
    migrationsRun: false,
    migrations: [__dirname + '/migrations/*{.ts,.js}'],
    // migrationsTableName: 'public.migrations',
    logging: true,
    namingStrategy: new SnakeNamingStrategy(),
  });
}

// ⬇️ Export a promise instead of top-level await
export default createDataSource();
