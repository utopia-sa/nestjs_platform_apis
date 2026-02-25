import './instrument';

import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import {
  SwaggerModule,
  DocumentBuilder,
  SwaggerCustomOptions,
} from '@nestjs/swagger';
import { AppModule } from './app.module';
import { SwaggerTheme, SwaggerThemeNameEnum } from 'swagger-themes';
import { Logger, ValidationPipe, VersioningType } from '@nestjs/common';
import { SwaggerUiOptions } from '@nestjs/swagger/dist/interfaces/swagger-ui-options.interface';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { WinstonModule } from 'nest-winston';
import { winstonConfig } from './common/logger/winston.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: WinstonModule.createLogger(winstonConfig),
  });

  app.enableCors({
    origin: ['*'],
    credentials: true,
  });

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  // Global pipes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Global filters & interceptors
  const httpAdapter = app.get(HttpAdapterHost);
  app.useGlobalFilters(new AllExceptionsFilter(httpAdapter));
  app.useGlobalInterceptors(
    new LoggingInterceptor(),
    // new TransformInterceptor(),
  );

  const config = new DocumentBuilder()
    .setTitle('Utopia APIS')
    .setDescription('This is the API documentation for Utopia')
    .setVersion('1.0')
    .addTag('Utopia')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter JWT token',
      },
      'Authorization',
    )
    .build();
  const theme = new SwaggerTheme();
  const swaggerUiOptions: SwaggerUiOptions = {
    docExpansion: 'none', // or 'list', 'full'
    tagsSorter: 'alpha',
    operationsSorter: 'alpha',
  };
  const options: SwaggerCustomOptions = {
    explorer: true,
    customCss: theme.getBuffer(SwaggerThemeNameEnum.DARK),
    jsonDocumentUrl: 'docs/json',
    swaggerOptions: swaggerUiOptions,
  };

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory, options);
  await app.listen(process.env.PORT ?? 3000);
  Logger.log(
    'Swagger is running on http://localhost:' +
      (process.env.PORT ?? 3000) +
      '/docs',
  );
  Logger.log(
    'App is running on http://localhost:' + (process.env.PORT ?? 3000),
  );
}
void bootstrap();
