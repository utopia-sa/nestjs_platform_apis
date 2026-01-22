import { Module } from '@nestjs/common';
import { SentryController } from './sentry-test.controller';

@Module({
  controllers: [SentryController],
})
export class SentryTestModule {}
