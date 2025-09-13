import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
// import { AuthMiddleware } from './auth/auth.middleware';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // app.use(AuthMiddleware); // Apply the middleware globally
  await app.listen(process.env.PORT ?? 3000);

  console.log(
    'App is running on http://localhost:' + (process.env.PORT ?? 3000),
  );
}
bootstrap();
