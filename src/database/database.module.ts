import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '../config/config.module';
import { ConfigService } from '../config/config.service';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';

@Module({
  imports: [
    ConfigModule,
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        return {
          type: 'postgres',
          url: configService.database.databaseUrl,
          schema: configService.database.databaseSchema,
          entities: [__dirname + '/../**/*.entity{.ts,.js}'],
          autoLoadEntities: true,
          synchronize: false,
          migrations: [__dirname + '/migrations/*{.ts,.js}'],
          namingStrategy: new SnakeNamingStrategy(),
          logging: true,
        };
      },
    }),
  ],
})
export class DatabaseModule {}

// type: 'postgres',
//     url: dbUrl,
//     schema: schema,
//     entities: [__dirname + '/../**/*.entity{.ts,.js}'],
//     synchronize: false,
//     migrationsRun: false,
//     migrations: [__dirname + '/migrations/*{.ts,.js}'],
//     logging: true,
//     namingStrategy: new SnakeNamingStrategy(),
