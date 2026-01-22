import { Controller, Get } from '@nestjs/common';

@Controller('sentry')
export class SentryController {
  @Get('/debug-sentry')
  getError() {
    // Send a log before throwing the error
    // Sentry.logger.info('User triggered test error', {
    //   action: 'test_error_endpoint',
    // });
    throw new Error('My first Sentry errorrrrrr!');
  }
}
