import './instrument';

import { NestFactory } from '@nestjs/core';
import {
  SwaggerModule,
  DocumentBuilder,
  SwaggerCustomOptions,
} from '@nestjs/swagger';
import { AppModule } from './app.module';
import { SwaggerTheme, SwaggerThemeNameEnum } from 'swagger-themes';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { SwaggerUiOptions } from '@nestjs/swagger/dist/interfaces/swagger-ui-options.interface';
// import { AuthMiddleware } from './auth/auth.middleware';
// import './instrument.ts';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true); // allow server-to-server / Postman

      const allowedPattern = /^https:\/\/([a-z0-9-]+\.)?utopia\.sa$/;

      if (allowedPattern.test(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  });

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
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

  console.log(
    'Swagger is running on http://localhost:' +
      (process.env.PORT ?? 3000) +
      '/docs',
  );
  console.log(
    'App is running on http://localhost:' + (process.env.PORT ?? 3000),
  );
  // console.log('Test Bitbucket Pipeline');
}
void bootstrap();
